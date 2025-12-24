import React, { useState } from 'react';
import { useExchangeRates, useExchangeRateMutation } from '@/hooks/useAdminData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { TrendingUp, Save } from 'lucide-react';
import { format } from 'date-fns';

const AdminExchangeRates = () => {
  const { data: rates, isLoading } = useExchangeRates();
  const rateMutation = useExchangeRateMutation();
  const { toast } = useToast();
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRate, setEditRate] = useState('');
  const [editMargin, setEditMargin] = useState('');

  const handleSaveRate = async (id: string) => {
    try {
      await rateMutation.mutateAsync({
        id,
        rate: parseFloat(editRate),
        adminMargin: parseFloat(editMargin)
      });
      toast({
        title: 'Exchange Rate Updated',
        description: 'The exchange rate has been updated successfully.'
      });
      setEditingId(null);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to update exchange rate.',
        variant: 'destructive'
      });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Exchange Rates</h1>
        <p className="text-muted-foreground">Manage currency exchange rates and margins</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Currency Exchange Rates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Rate</TableHead>
                  <TableHead>Admin Margin %</TableHead>
                  <TableHead>Effective Rate</TableHead>
                  <TableHead>Last Updated</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rates?.map((rate) => {
                  const effectiveRate = Number(rate.rate) * (1 - Number(rate.admin_margin) / 100);
                  
                  return (
                    <TableRow key={rate.id}>
                      <TableCell className="font-medium">{rate.from_currency}</TableCell>
                      <TableCell className="font-medium">{rate.to_currency}</TableCell>
                      <TableCell>
                        {editingId === rate.id ? (
                          <Input
                            type="number"
                            step="0.01"
                            value={editRate}
                            onChange={(e) => setEditRate(e.target.value)}
                            className="w-24"
                          />
                        ) : (
                          <span className="text-primary font-medium">
                            {Number(rate.rate).toFixed(2)}
                          </span>
                        )}
                      </TableCell>
                      <TableCell>
                        {editingId === rate.id ? (
                          <Input
                            type="number"
                            step="0.01"
                            value={editMargin}
                            onChange={(e) => setEditMargin(e.target.value)}
                            className="w-20"
                          />
                        ) : (
                          <span>{Number(rate.admin_margin).toFixed(2)}%</span>
                        )}
                      </TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {effectiveRate.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        {format(new Date(rate.updated_at), 'MMM d, yyyy HH:mm')}
                      </TableCell>
                      <TableCell>
                        {editingId === rate.id ? (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => handleSaveRate(rate.id)}
                              disabled={rateMutation.isPending}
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
                              setEditingId(rate.id);
                              setEditRate(String(rate.rate));
                              setEditMargin(String(rate.admin_margin));
                            }}
                          >
                            Edit
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
                {(!rates || rates.length === 0) && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                      No exchange rates configured
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rate Calculator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Send (SAR)</p>
              <Input type="number" placeholder="1000" id="calc-sar" />
            </div>
            <div className="flex items-center justify-center">
              <TrendingUp className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Receive (PKR)</p>
              <Input 
                type="number" 
                readOnly 
                value={rates?.[0] ? (1000 * Number(rates[0].rate) * (1 - Number(rates[0].admin_margin) / 100)).toFixed(2) : '0'}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminExchangeRates;
