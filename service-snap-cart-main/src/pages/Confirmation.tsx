import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, MapPin, Clock, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";

const Confirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state;

  useEffect(() => {
    if (!orderData) {
      navigate("/");
      return;
    }

    // Simulate sending order to owner
    console.log("Order details sent to owner:", orderData);
    
    toast.success("Order confirmed!", {
      description: "We've received your booking and will contact you shortly.",
    });
  }, [orderData, navigate]);

  if (!orderData) {
    return null;
  }

  const { cart, address, selectedSlot, pincode, landmark, total } = orderData;

  return (
    <div className="min-h-screen bg-secondary/30">
      <div className="container mx-auto px-4 py-6 max-w-3xl">
        <Alert className="mb-6 border-success bg-success/10">
          <CheckCircle className="h-5 w-5 text-success" />
          <AlertTitle className="text-success">Booking Confirmed!</AlertTitle>
          <AlertDescription>
            Your service has been scheduled successfully. You will receive a confirmation call shortly.
          </AlertDescription>
        </Alert>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Order Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Service Details */}
            <div>
              <h3 className="font-semibold mb-3">Services Booked</h3>
              <div className="space-y-2">
                {cart.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between py-2 border-b last:border-0">
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.duration}</p>
                    </div>
                    <p className="font-semibold">₹{item.price}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Service Address
              </h3>
              <p className="text-sm text-muted-foreground">
                {address}
                {landmark && `, ${landmark}`}
                <br />
                Pincode: {pincode}
              </p>
            </div>

            {/* Time Slot */}
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Clock className="h-4 w-4 text-primary" />
                Scheduled Time
              </h3>
              <p className="text-sm text-muted-foreground">{selectedSlot}</p>
            </div>

            {/* Total */}
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold">Total Amount</span>
                <span className="text-2xl font-bold text-primary">₹{total}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Payment to be made after service completion
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-3">
              <Phone className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">Confirmation Call</p>
                <p className="text-sm text-muted-foreground">
                  Our team will call you within 30 minutes to confirm your booking
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">Professional Service</p>
                <p className="text-sm text-muted-foreground">
                  Our expert technician will arrive at your scheduled time
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="font-medium">Order Confirmation</p>
                <p className="text-sm text-muted-foreground">
                  You'll receive an email with your booking details
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 flex gap-4">
          <Button onClick={() => navigate("/")} variant="outline" className="flex-1">
            Book Another Service
          </Button>
          <Button onClick={() => window.print()} className="flex-1">
            Print Receipt
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
