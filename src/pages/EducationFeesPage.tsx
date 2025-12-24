import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { 
  GraduationCap,
  School,
  BookOpen,
  Search,
  CheckCircle2,
  Clock,
  Building,
  Users,
  FileText,
  ArrowRight
} from "lucide-react";

const institutionTypes = [
  { id: 'school', name: 'Schools', icon: School },
  { id: 'college', name: 'Colleges', icon: BookOpen },
  { id: 'university', name: 'Universities', icon: GraduationCap },
  { id: 'academy', name: 'Academies', icon: Building }
];

const sampleInstitutions = [
  { 
    id: 1, 
    name: 'Beacon House School System', 
    type: 'school',
    city: 'Multiple Cities',
    verified: true
  },
  { 
    id: 2, 
    name: 'The City School', 
    type: 'school',
    city: 'Multiple Cities',
    verified: true
  },
  { 
    id: 3, 
    name: 'LUMS', 
    type: 'university',
    city: 'Lahore',
    verified: true
  },
  { 
    id: 4, 
    name: 'FAST-NUCES', 
    type: 'university',
    city: 'Multiple Cities',
    verified: true
  },
  { 
    id: 5, 
    name: 'Roots Millennium Schools', 
    type: 'school',
    city: 'Multiple Cities',
    verified: true
  },
  { 
    id: 6, 
    name: 'COMSATS University', 
    type: 'university',
    city: 'Multiple Cities',
    verified: true
  }
];

const EducationFeesPage = () => {
  const { user } = useAuth();
  const [selectedType, setSelectedType] = useState('school');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInstitution, setSelectedInstitution] = useState<number | null>(null);
  const [studentId, setStudentId] = useState('');
  const [amount, setAmount] = useState('');

  const filteredInstitutions = sampleInstitutions.filter(inst => 
    inst.type === selectedType && 
    inst.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handlePayFees = () => {
    if (!user) {
      toast.error('Please login to pay fees');
      return;
    }
    if (!selectedInstitution || !studentId || !amount) {
      toast.error('Please fill all required details');
      return;
    }
    const institution = sampleInstitutions.find(i => i.id === selectedInstitution);
    toast.success(`Processing PKR ${parseFloat(amount).toLocaleString()} payment to ${institution?.name}...`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
              <GraduationCap className="h-3 w-3 mr-1" />
              Education Payments
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Pay <span className="text-gradient">Education Fees</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              School fees, university tuition, coaching fees - pay all education expenses online
            </p>
          </div>

          {/* Institution Type Selection */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {institutionTypes.map((type) => {
              const Icon = type.icon;
              const isSelected = selectedType === type.id;
              return (
                <Card 
                  key={type.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                  }`}
                  onClick={() => setSelectedType(type.id)}
                >
                  <CardContent className="p-4 text-center">
                    <Icon className={`h-8 w-8 mx-auto mb-2 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                    <span className="font-medium">{type.name}</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Search & Select Institution */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-primary" />
                Find Your Institution
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by institution name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredInstitutions.map((inst) => {
                  const isSelected = selectedInstitution === inst.id;
                  return (
                    <Card 
                      key={inst.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        isSelected ? 'ring-2 ring-primary bg-primary/5' : ''
                      }`}
                      onClick={() => setSelectedInstitution(isSelected ? null : inst.id)}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <GraduationCap className="h-6 w-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-semibold">{inst.name}</h3>
                            {inst.verified && (
                              <CheckCircle2 className="h-4 w-4 text-success" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{inst.city}</p>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isSelected ? 'border-primary bg-primary' : 'border-muted-foreground'
                        }`}>
                          {isSelected && <div className="w-2 h-2 rounded-full bg-primary-foreground" />}
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>

              {filteredInstitutions.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  <School className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No institutions found</p>
                  <p className="text-sm">Try a different search term</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Form */}
          {selectedInstitution && (
            <Card className="mb-8 animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Payment Details
                </CardTitle>
                <CardDescription>
                  {sampleInstitutions.find(i => i.id === selectedInstitution)?.name}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="studentId">Student ID / Roll Number</Label>
                    <Input
                      id="studentId"
                      placeholder="Enter student ID"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="feeType">Fee Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select fee type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tuition">Tuition Fee</SelectItem>
                        <SelectItem value="admission">Admission Fee</SelectItem>
                        <SelectItem value="exam">Examination Fee</SelectItem>
                        <SelectItem value="hostel">Hostel Fee</SelectItem>
                        <SelectItem value="transport">Transport Fee</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (PKR)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Enter fee amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="text-xl"
                  />
                </div>

                <Button className="w-full" size="lg" onClick={handlePayFees}>
                  Pay PKR {amount ? parseFloat(amount).toLocaleString() : '0'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Recent Payments */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Recent Education Payments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-muted-foreground">
                <GraduationCap className="h-12 w-12 mx-auto mb-3 opacity-50" />
                <p>No recent payments</p>
                <p className="text-sm">Your education payment history will appear here</p>
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Instant Confirmation</h3>
                <p className="text-sm text-muted-foreground">Get receipt immediately</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <CheckCircle2 className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">500+ Institutions</h3>
                <p className="text-sm text-muted-foreground">Schools & universities</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">No Extra Charges</h3>
                <p className="text-sm text-muted-foreground">Pay exact fee amount</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
      <MobileBottomNav />
    </div>
  );
};

export default EducationFeesPage;
