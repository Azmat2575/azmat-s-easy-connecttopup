import React, { useState } from 'react';
import { useNetworks, usePackages } from '@/hooks/useNetworks';
import { useNetworkProfitMutation } from '@/hooks/useAdminData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Percent, Save } from 'lucide-react';

const AdminNetworks = () => {
  const { data: networks, isLoading } = useNetworks();
  const { data: packages } = usePackages();
  const profitMutation = useNetworkProfitMutation();
  const { toast } = useToast();
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleSaveProfit = async (networkId: string) => {
    try {
      await profitMutation.mutateAsync({
        networkId,
        profitPercentage: parseFloat(editValue)
      });
      toast({
        title: 'Profit Updated',
        description: 'Network profit percentage has been updated.'
      });
      setEditingId(null);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update profit percentage.',
        variant: 'destructive'
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Networks & Profit</h1>
        <p className="text-muted-foreground">Manage network profit percentages</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Percent className="h-5 w-5" />
            Network Profit Settings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Network</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Profit %</TableHead>
                  <TableHead>Packages</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {networks?.map((network) => {
                  const networkPackages = packages?.filter(p => p.network_id === network.id) || [];
                  
                  return (
                    <TableRow key={network.id}>
                      <TableCell className="font-medium">{network.name}</TableCell>
                      <TableCell className="uppercase">{network.code}</TableCell>
                      <TableCell>
                        {editingId === network.id ? (
                          <div className="flex items-center gap-2">
                            <Input
                              type="number"
                              step="0.01"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              className="w-20"
                            />
                            <span>%</span>
                          </div>
                        ) : (
                          <span className="text-green-600 font-medium">
                            {Number(network.profit_percentage).toFixed(2)}%
                          </span>
                        )}
                      </TableCell>
                      <TableCell>{networkPackages.length}</TableCell>
                      <TableCell>
                        {editingId === network.id ? (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleSaveProfit(network.id)}
                              disabled={profitMutation.isPending}
                            >
                              <Save className="h-4 w-4 mr-1" />
                              Save
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </Button>
                          </div>
                        ) : (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setEditingId(network.id);
                              setEditValue(String(network.profit_percentage));
                            }}
                          >
                            Edit Profit
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Packages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Network</TableHead>
                  <TableHead>Package</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Base Price</TableHead>
                  <TableHead>Validity</TableHead>
                  <TableHead>Data</TableHead>
                  <TableHead>SMS</TableHead>
                  <TableHead>Minutes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {packages?.map((pkg: any) => (
                  <TableRow key={pkg.id}>
                    <TableCell>{pkg.networks?.name}</TableCell>
                    <TableCell className="font-medium">{pkg.name}</TableCell>
                    <TableCell className="capitalize">{pkg.type}</TableCell>
                    <TableCell>{formatCurrency(Number(pkg.base_price))}</TableCell>
                    <TableCell>{pkg.validity_days} days</TableCell>
                    <TableCell>
                      {pkg.data_mb ? `${pkg.data_mb >= 1000 ? (pkg.data_mb / 1000).toFixed(0) + 'GB' : pkg.data_mb + 'MB'}` : '-'}
                    </TableCell>
                    <TableCell>{pkg.sms_count || '-'}</TableCell>
                    <TableCell>{pkg.minutes || '-'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminNetworks;
