import React from 'react';
import { useResellers, useResellerLevels } from '@/hooks/useAdminData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { format } from 'date-fns';
import { UserPlus, Award } from 'lucide-react';

const AdminResellers = () => {
  const { data: resellers, isLoading } = useResellers();
  const { data: levels } = useResellerLevels();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-96" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Resellers</h1>
          <p className="text-muted-foreground">Manage your reseller network</p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Add Reseller
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {levels?.map((level) => (
          <Card key={level.id}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-medium">{level.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {Number(level.commission_percentage).toFixed(1)}% commission
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Min: {formatCurrency(Number(level.min_monthly_sales))}/month
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>All Resellers ({resellers?.length || 0})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Reseller</TableHead>
                  <TableHead>Business Name</TableHead>
                  <TableHead>Level</TableHead>
                  <TableHead>Total Sales</TableHead>
                  <TableHead>Commission Earned</TableHead>
                  <TableHead>White Label</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Joined</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {resellers?.map((reseller: any) => (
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
                        {reseller.reseller_levels?.name || 'None'}
                      </Badge>
                    </TableCell>
                    <TableCell>{formatCurrency(Number(reseller.total_sales))}</TableCell>
                    <TableCell className="text-green-600">
                      {formatCurrency(Number(reseller.total_commission))}
                    </TableCell>
                    <TableCell>
                      <Badge variant={reseller.white_label_enabled ? 'default' : 'secondary'}>
                        {reseller.white_label_enabled ? 'Enabled' : 'Disabled'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={reseller.is_active ? 'default' : 'destructive'}>
                        {reseller.is_active ? 'Active' : 'Inactive'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(reseller.created_at), 'MMM d, yyyy')}
                    </TableCell>
                  </TableRow>
                ))}
                {(!resellers || resellers.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                      No resellers found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminResellers;
