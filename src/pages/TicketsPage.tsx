import { useState } from 'react';
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";
import { 
  Bus,
  Train,
  Plane,
  Film,
  Calendar,
  MapPin,
  Clock,
  Users,
  Search,
  ArrowRight,
  Star,
  Ticket
} from "lucide-react";

const cities = [
  'Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Faisalabad', 
  'Multan', 'Peshawar', 'Quetta', 'Hyderabad', 'Sialkot'
];

const busOperators = [
  { id: 'daewoo', name: 'Daewoo Express', rating: 4.5, logo: '🚌' },
  { id: 'faisal', name: 'Faisal Movers', rating: 4.3, logo: '🚍' },
  { id: 'skyways', name: 'Skyways', rating: 4.2, logo: '🚐' },
  { id: 'bilal', name: 'Bilal Travels', rating: 4.0, logo: '🚎' }
];

const sampleMovies = [
  { id: 1, title: 'Maula Jatt 2', rating: 8.5, genre: 'Action', showtime: '7:00 PM', price: 800 },
  { id: 2, title: 'London Nahi Jaunga', rating: 7.8, genre: 'Comedy', showtime: '9:30 PM', price: 700 },
  { id: 3, title: 'Quaid-e-Azam Zindabad', rating: 7.5, genre: 'Action/Comedy', showtime: '4:00 PM', price: 650 }
];

const TicketsPage = () => {
  const { user } = useAuth();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [passengers, setPassengers] = useState('1');
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);

  const handleSearchBuses = () => {
    if (!fromCity || !toCity || !travelDate) {
      toast.error('Please fill all travel details');
      return;
    }
    toast.success('Searching available buses...');
  };

  const handleBookTicket = (operatorId: string) => {
    if (!user) {
      toast.error('Please login to book tickets');
      return;
    }
    const operator = busOperators.find(o => o.id === operatorId);
    toast.success(`Booking ticket with ${operator?.name}...`);
  };

  const handleBookMovie = (movieId: number) => {
    if (!user) {
      toast.error('Please login to book tickets');
      return;
    }
    const movie = sampleMovies.find(m => m.id === movieId);
    toast.success(`Booking ${movie?.title} ticket...`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 py-8 pb-24 lg:pb-8">
        <div className="container max-w-6xl mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-10">
            <Badge variant="outline" className="mb-4 bg-primary/10 text-primary border-primary/20">
              <Ticket className="h-3 w-3 mr-1" />
              Ticket Booking
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Book Your <span className="text-gradient">Journey</span>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Bus tickets, movie shows, events and more - all in one place
            </p>
          </div>

          <Tabs defaultValue="bus" className="space-y-8">
            <TabsList className="grid grid-cols-4 max-w-2xl mx-auto">
              <TabsTrigger value="bus" className="flex items-center gap-2">
                <Bus className="h-4 w-4" />
                <span className="hidden sm:inline">Bus</span>
              </TabsTrigger>
              <TabsTrigger value="train" className="flex items-center gap-2">
                <Train className="h-4 w-4" />
                <span className="hidden sm:inline">Train</span>
              </TabsTrigger>
              <TabsTrigger value="flights" className="flex items-center gap-2">
                <Plane className="h-4 w-4" />
                <span className="hidden sm:inline">Flights</span>
              </TabsTrigger>
              <TabsTrigger value="movies" className="flex items-center gap-2">
                <Film className="h-4 w-4" />
                <span className="hidden sm:inline">Movies</span>
              </TabsTrigger>
            </TabsList>

            {/* Bus Booking Tab */}
            <TabsContent value="bus" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bus className="h-5 w-5 text-primary" />
                    Book Bus Tickets
                  </CardTitle>
                  <CardDescription>
                    Travel to any city in Pakistan with leading bus operators
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                    <div className="space-y-2">
                      <Label>From</Label>
                      <Select value={fromCity} onValueChange={setFromCity}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select city" />
                        </SelectTrigger>
                        <SelectContent>
                          {cities.map(city => (
                            <SelectItem key={city} value={city}>{city}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>To</Label>
                      <Select value={toCity} onValueChange={setToCity}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select city" />
                        </SelectTrigger>
                        <SelectContent>
                          {cities.filter(c => c !== fromCity).map(city => (
                            <SelectItem key={city} value={city}>{city}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Date</Label>
                      <Input
                        type="date"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Passengers</Label>
                      <Select value={passengers} onValueChange={setPassengers}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {[1, 2, 3, 4, 5, 6].map(n => (
                            <SelectItem key={n} value={String(n)}>{n} Passenger{n > 1 ? 's' : ''}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button className="w-full" size="lg" onClick={handleSearchBuses}>
                    <Search className="h-4 w-4 mr-2" />
                    Search Buses
                  </Button>
                </CardContent>
              </Card>

              {/* Bus Operators */}
              <div>
                <h2 className="text-lg font-semibold mb-4">Available Operators</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {busOperators.map((operator) => (
                    <Card 
                      key={operator.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedOperator === operator.id ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => setSelectedOperator(operator.id)}
                    >
                      <CardContent className="p-4 flex items-center gap-4">
                        <div className="text-4xl">{operator.logo}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{operator.name}</h3>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                            <span>{operator.rating}</span>
                          </div>
                        </div>
                        <Button 
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookTicket(operator.id);
                          }}
                        >
                          Book
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Train Tab */}
            <TabsContent value="train" className="space-y-6">
              <Card>
                <CardContent className="p-12 text-center">
                  <Train className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Train Booking Coming Soon</h3>
                  <p className="text-muted-foreground">
                    Pakistan Railways integration is under development
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Flights Tab */}
            <TabsContent value="flights" className="space-y-6">
              <Card>
                <CardContent className="p-12 text-center">
                  <Plane className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Flight Booking Coming Soon</h3>
                  <p className="text-muted-foreground">
                    PIA and other airlines integration coming soon
                  </p>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Movies Tab */}
            <TabsContent value="movies" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Film className="h-5 w-5 text-primary" />
                    Now Showing
                  </CardTitle>
                  <CardDescription>
                    Book movie tickets at cinemas near you
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sampleMovies.map((movie) => (
                      <Card key={movie.id} className="overflow-hidden">
                        <div className="aspect-[2/3] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <Film className="h-16 w-16 text-muted-foreground" />
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-semibold mb-1">{movie.title}</h3>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                            <Badge variant="secondary">{movie.genre}</Badge>
                            <div className="flex items-center gap-1">
                              <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                              {movie.rating}
                            </div>
                          </div>
                          <div className="flex items-center gap-2 text-sm mb-3">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span>{movie.showtime}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-semibold">PKR {movie.price}</span>
                            <Button size="sm" onClick={() => handleBookMovie(movie.id)}>
                              Book Now
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardContent className="p-6 text-center">
                <MapPin className="h-10 w-10 text-primary mx-auto mb-3" />
                <h3 className="font-semibold mb-1">All Destinations</h3>
                <p className="text-sm text-muted-foreground">Travel across Pakistan</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
              <CardContent className="p-6 text-center">
                <Ticket className="h-10 w-10 text-success mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Instant Booking</h3>
                <p className="text-sm text-muted-foreground">Get e-tickets instantly</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 text-accent mx-auto mb-3" />
                <h3 className="font-semibold mb-1">Best Operators</h3>
                <p className="text-sm text-muted-foreground">Trusted travel partners</p>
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

export default TicketsPage;
