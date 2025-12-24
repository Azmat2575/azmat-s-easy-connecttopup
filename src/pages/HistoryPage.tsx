import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Search, 
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  Smartphone,
  Send,
  CheckCircle2,
  Clock,
  XCircle,
  Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";

const transactions = [
  {
    id: "TXN001",
    type: "recharge",
    status: "completed",
    amount: 500,
    currency: "PKR",
    recipient: "+92 300 1234567",
    network: "Jazz",
    date: "2024-01-15T10:30:00",
    description: "Monthly Supreme Package"
  },
  {
    id: "TXN002",
    type: "transfer",
    status: "completed",
    amount: 75500,
    currency: "PKR",
    recipient: "Ahmed Khan",
    method: "Easypaisa",
    date: "2024-01-14T15:45:00",
    description: "Money Transfer",
    sarAmount: 1000
  },
  {
    id: "TXN003",
    type: "recharge",
    status: "pending",
    amount: 150,
    currency: "PKR",
    recipient: "+92 345 6789012",
    network: "Zong",
    date: "2024-01-14T09:20:00",
    description: "Weekly Mega Package"
  },
  {
    id: "TXN004",
    type: "transfer",
    status: "failed",
    amount: 37750,
    currency: "PKR",
    recipient: "Fatima Bibi",
    method: "JazzCash",
    date: "2024-01-13T18:00:00",
    description: "Money Transfer",
    sarAmount: 500
  },
  {
    id: "TXN005",
    type: "recharge",
    status: "completed",
    amount: 200,
    currency: "PKR",
    recipient: "+92 311 2345678",
    network: "Telenor",
    date: "2024-01-12T12:15:00",
    description: "Daily Max Package"
  },
];

const statusConfig = {
  completed: { icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
  pending: { icon: Clock, color: "text-warning", bg: "bg-warning/10" },
  failed: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
};

const networkColors: Record<string, string> = {
  Jazz: "bg-network-jazz",
  Zong: "bg-network-zong",
  Telenor: "bg-network-telenor",
  Ufone: "bg-network-ufone",
};

export default function HistoryPage() {
  const [selectedTab, setSelectedTab] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTransactions = transactions.filter((txn) => {
    const matchesTab = selectedTab === "all" || txn.type === selectedTab;
    const matchesSearch = 
      txn.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      txn.recipient.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 py-8">
        <div className="container">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Transaction History</h1>
              <p className="text-muted-foreground">
                View all your recharges and money transfers
              </p>
            </div>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 sm:grid-cols-3 mb-8">
            <Card variant="elevated" className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Smartphone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Total Recharges</div>
                  <div className="text-2xl font-bold">PKR 850</div>
                </div>
              </div>
            </Card>
            <Card variant="elevated" className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-success/10">
                  <Send className="h-5 w-5 text-success" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Total Transfers</div>
                  <div className="text-2xl font-bold">SAR 1,500</div>
                </div>
              </div>
            </Card>
            <Card variant="elevated" className="p-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-accent/10">
                  <Calendar className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">This Month</div>
                  <div className="text-2xl font-bold">5 Transactions</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by ID or recipient..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Tabs value={selectedTab} onValueChange={setSelectedTab}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="recharge">Recharges</TabsTrigger>
                <TabsTrigger value="transfer">Transfers</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Transaction List */}
          <Card variant="elevated" className="overflow-hidden">
            <div className="divide-y">
              {filteredTransactions.map((txn) => {
                const StatusIcon = statusConfig[txn.status as keyof typeof statusConfig].icon;
                const statusColor = statusConfig[txn.status as keyof typeof statusConfig].color;
                const statusBg = statusConfig[txn.status as keyof typeof statusConfig].bg;

                return (
                  <div
                    key={txn.id}
                    className="p-4 hover:bg-accent/5 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      {/* Icon */}
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        txn.type === "recharge" ? "bg-primary/10" : "bg-success/10"
                      )}>
                        {txn.type === "recharge" ? (
                          <Smartphone className="h-6 w-6 text-primary" />
                        ) : (
                          <Send className="h-6 w-6 text-success" />
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold truncate">{txn.description}</span>
                          {txn.type === "recharge" && txn.network && (
                            <div className={cn(
                              "w-4 h-4 rounded-full",
                              networkColors[txn.network]
                            )} />
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                          <span className="truncate">{txn.recipient}</span>
                          <span>•</span>
                          <span>{txn.id}</span>
                        </div>
                      </div>

                      {/* Amount & Status */}
                      <div className="text-right">
                        <div className="font-semibold">
                          {txn.type === "transfer" && txn.sarAmount && (
                            <span className="text-muted-foreground text-sm mr-2">
                              SAR {txn.sarAmount}
                            </span>
                          )}
                          <span className={txn.type === "transfer" ? "text-success" : ""}>
                            {txn.currency} {txn.amount.toLocaleString()}
                          </span>
                        </div>
                        <div className="flex items-center justify-end gap-2 mt-1">
                          <Badge variant="secondary" className={cn("text-xs", statusBg, statusColor)}>
                            <StatusIcon className="h-3 w-3 mr-1" />
                            {txn.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Date */}
                      <div className="text-right text-sm text-muted-foreground hidden sm:block">
                        <div>{formatDate(txn.date)}</div>
                        <div>{formatTime(txn.date)}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredTransactions.length === 0 && (
              <div className="p-12 text-center text-muted-foreground">
                No transactions found
              </div>
            )}
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
}
