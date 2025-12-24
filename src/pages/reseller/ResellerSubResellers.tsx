import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useSubResellers, useResellerProfile } from '@/hooks/useResellerData';
import { format } from 'date-fns';
import {
  Users,
  UserPlus,
  Search,
  Award,
  TrendingUp,
  DollarSign,
  MoreHorizontal,
  Mail,
  Phone,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

const ResellerSubResellers = () => {
  const { data: subResellers, isLoading } = useSubResellers();
  const { data: profile } = useResellerProfile();
  const [searchQuery, setSearchQuery] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleInvite = () => {
    toast.success(`Invitation sent to ${inviteEmail}`);
    setInviteEmail('');
  };

  const filteredResellers = subResellers?.filter((reseller: any) => {
    const searchLower = searchQuery.toLowerCase();
    return (
      reseller.business_name?.toLowerCase().includes(searchLower) ||
      reseller.profiles?.full_name?.toLowerCase().includes(searchLower) ||
      reseller.profiles?.email?.toLowerCase().includes(searchLower)
    );
  });

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-32" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  const totalSales = subResellers?.reduce((sum: number, r: any) => sum + Number(r.total_sales || 0), 0) || 0;
  const totalCommission = subResellers?.reduce((sum: number, r: any) => sum + Number(r.total_commission || 0), 0) || 0;
  const activeCount = subResellers?.filter((r: any) => r.is_active).length || 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Sub-Reseller Network</h1>
          <p className="text-muted-foreground">Manage your reseller network and earn commissions</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Invite Sub-Reseller
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Sub-Reseller</DialogTitle>
              <DialogDescription>
                Send an invitation to join your reseller network
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label>Email Address</Label>
                <Input
                  type="email"
                  placeholder="Enter email address"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm">
                  <strong>Your referral code:</strong>{' '}
                  <span className="font-mono">{profile?.id?.slice(0, 8).toUpperCase()}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Share this code for manual sign-ups
                </p>
              </div>
              <Button onClick={handleInvite} className="w-full" disabled={!inviteEmail}>
                <Mail className="h-4 w-4 mr-2" />
                Send Invitation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{subResellers?.length || 0}</p>
                <p className="text-sm text-muted-foreground">Total Sub-Resellers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-green-500/10">
                <TrendingUp className="h-6 w-6 text-green-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{activeCount}</p>
                <p className="text-sm text-muted-foreground">Active Resellers</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-blue-500/10">
                <DollarSign className="h-6 w-6 text-blue-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatCurrency(totalSales)}</p>
                <p className="text-sm text-muted-foreground">Network Sales</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-purple-500/10">
                <Award className="h-6 w-6 text-purple-500" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatCurrency(totalCommission)}</p>
                <p className="text-sm text-muted-foreground">Network Commission</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search & Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <CardTitle>All Sub-Resellers</CardTitle>
              <CardDescription>
                {subResellers?.length || 0} resellers in your network
              </CardDescription>
            </div>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search resellers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredResellers && filteredResellers.length > 0 ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Reseller</TableHead>
                    <TableHead>Business</TableHead>
                    <TableHead>Level</TableHead>
                    <TableHead>Total Sales</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined</TableHead>
                    <TableHead></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredResellers.map((reseller: any) => (
                    <TableRow key={reseller.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{reseller.profiles?.full_name || 'N/A'}</p>
                          <p className="text-sm text-muted-foreground">{reseller.profiles?.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{reseller.business_name || '-'}</TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {reseller.reseller_levels?.name || 'Standard'}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatCurrency(Number(reseller.total_sales))}</TableCell>
                      <TableCell className="text-green-500">
                        {formatCurrency(Number(reseller.total_commission))}
                      </TableCell>
                      <TableCell>
                        <Badge variant={reseller.is_active ? 'default' : 'destructive'}>
                          {reseller.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {format(new Date(reseller.created_at), 'MMM d, yyyy')}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Mail className="h-4 w-4 mr-2" />
                              Send Email
                            </DropdownMenuItem>
                            {reseller.profiles?.phone && (
                              <DropdownMenuItem>
                                <Phone className="h-4 w-4 mr-2" />
                                Call
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-12">
              <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium">No Sub-Resellers Yet</h3>
              <p className="text-muted-foreground mt-1">
                Start building your network by inviting resellers
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ResellerSubResellers;
