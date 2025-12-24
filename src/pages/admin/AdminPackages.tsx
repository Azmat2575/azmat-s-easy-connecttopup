import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Package, 
  RefreshCw, 
  Search, 
  Edit2, 
  Check, 
  X, 
  Clock,
  Wifi,
  Phone,
  MessageSquare,
  AlertCircle
} from "lucide-react";
import { useNetworks, usePackages } from "@/hooks/useNetworks";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";

const networkColors: Record<string, string> = {
  jazz: "bg-red-500",
  zong: "bg-green-500",
  telenor: "bg-blue-500",
  ufone: "bg-orange-500",
};

export default function AdminPackages() {
  const { data: networks, isLoading: networksLoading } = useNetworks();
  const { data: packages, isLoading: packagesLoading } = usePackages();
  const queryClient = useQueryClient();

  const [searchQuery, setSearchQuery] = useState("");
  const [networkFilter, setNetworkFilter] = useState("all");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<{
    profit_margin: number;
    is_active: boolean;
  }>({ profit_margin: 5, is_active: true });
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = async (networkCode?: string) => {
    setIsSyncing(true);
    try {
      const { data, error } = await supabase.functions.invoke('sync-packages', {
        body: { networkCode, forceSync: true }
      });

      if (error) throw error;

      toast.success(`Sync completed: ${data.results?.length || 0} networks synced`);
      queryClient.invalidateQueries({ queryKey: ['packages'] });
    } catch (error) {
      console.error('Sync error:', error);
      toast.error('Failed to sync packages');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleEdit = (pkg: any) => {
    setEditingId(pkg.id);
    setEditValues({
      profit_margin: pkg.profit_margin || 5,
      is_active: pkg.is_active
    });
  };

  const handleSave = async (pkgId: string) => {
    try {
      const { error } = await supabase
        .from('packages')
        .update({
          profit_margin: editValues.profit_margin,
          is_active: editValues.is_active
        })
        .eq('id', pkgId);

      if (error) throw error;

      toast.success('Package updated successfully');
      queryClient.invalidateQueries({ queryKey: ['packages'] });
      setEditingId(null);
    } catch (error) {
      console.error('Update error:', error);
      toast.error('Failed to update package');
    }
  };

  const handleToggleActive = async (pkgId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('packages')
        .update({ is_active: !currentStatus })
        .eq('id', pkgId);

      if (error) throw error;

      toast.success(`Package ${!currentStatus ? 'enabled' : 'disabled'}`);
      queryClient.invalidateQueries({ queryKey: ['packages'] });
    } catch (error) {
      console.error('Toggle error:', error);
      toast.error('Failed to update package status');
    }
  };

  const filteredPackages = packages?.filter((pkg) => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pkg.package_code?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesNetwork = networkFilter === "all" || pkg.network_id === networkFilter;
    return matchesSearch && matchesNetwork;
  }) || [];

  const formatData = (mb: number | null) => {
    if (!mb) return '-';
    if (mb >= 1000) return `${(mb / 1000).toFixed(0)} GB`;
    return `${mb} MB`;
  };

  const getNetworkBadge = (networkId: string) => {
    const network = networks?.find(n => n.id === networkId);
    if (!network) return null;
    return (
      <Badge className={`${networkColors[network.code]} text-white`}>
        {network.name}
      </Badge>
    );
  };

  if (packagesLoading || networksLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Package className="h-6 w-6 text-primary" />
            Package Management
          </h1>
          <p className="text-muted-foreground text-sm">
            {packages?.length || 0} total packages • Last sync: {packages?.[0]?.last_synced_at ? format(new Date(packages[0].last_synced_at), 'PPp') : 'Never'}
          </p>
        </div>
        <Button onClick={() => handleSync()} disabled={isSyncing}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Syncing...' : 'Sync All Networks'}
        </Button>
      </div>

      {/* Network Quick Sync */}
      <div className="flex flex-wrap gap-2">
        {networks?.map((network) => (
          <Button
            key={network.id}
            variant="outline"
            size="sm"
            onClick={() => handleSync(network.code)}
            disabled={isSyncing}
            className="gap-2"
          >
            <div className={`w-3 h-3 rounded-full ${networkColors[network.code]}`} />
            Sync {network.name}
          </Button>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search packages by name or code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={networkFilter} onValueChange={setNetworkFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by network" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Networks</SelectItem>
                {networks?.map((network) => (
                  <SelectItem key={network.id} value={network.id}>
                    {network.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Packages Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Official Packages ({filteredPackages.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Package</TableHead>
                  <TableHead>Network</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Details</TableHead>
                  <TableHead>Validity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Profit %</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPackages.map((pkg) => {
                  const isEditing = editingId === pkg.id;
                  const sellingPrice = pkg.base_price + (pkg.base_price * (pkg.profit_margin || 5) / 100);

                  return (
                    <TableRow key={pkg.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{pkg.name}</p>
                          <p className="text-xs text-muted-foreground">{pkg.package_code}</p>
                        </div>
                      </TableCell>
                      <TableCell>{getNetworkBadge(pkg.network_id)}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className="capitalize">
                          {pkg.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3 text-sm">
                          <span className="flex items-center gap-1">
                            <Wifi className="h-3 w-3 text-primary" />
                            {formatData(pkg.data_mb)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3 text-green-500" />
                            {pkg.minutes || '-'}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="h-3 w-3 text-blue-500" />
                            {pkg.sms_count || '-'}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {pkg.validity_days} days
                        </span>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">PKR {sellingPrice.toFixed(0)}</p>
                          <p className="text-xs text-muted-foreground">Base: {pkg.base_price}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {isEditing ? (
                          <Input
                            type="number"
                            value={editValues.profit_margin}
                            onChange={(e) => setEditValues({ 
                              ...editValues, 
                              profit_margin: Number(e.target.value) 
                            })}
                            className="w-20 h-8"
                          />
                        ) : (
                          <Badge variant="secondary">{pkg.profit_margin || 5}%</Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {isEditing ? (
                          <Switch
                            checked={editValues.is_active}
                            onCheckedChange={(checked) => 
                              setEditValues({ ...editValues, is_active: checked })
                            }
                          />
                        ) : (
                          <Badge variant={pkg.is_active ? "default" : "destructive"}>
                            {pkg.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {isEditing ? (
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleSave(pkg.id)}
                              className="h-8 w-8"
                            >
                              <Check className="h-4 w-4 text-green-500" />
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => setEditingId(null)}
                              className="h-8 w-8"
                            >
                              <X className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              size="icon"
                              variant="ghost"
                              onClick={() => handleEdit(pkg)}
                              className="h-8 w-8"
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Switch
                              checked={pkg.is_active}
                              onCheckedChange={() => handleToggleActive(pkg.id, pkg.is_active)}
                            />
                          </div>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>

          {filteredPackages.length === 0 && (
            <div className="text-center py-12">
              <AlertCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No packages found</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
