"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { generateBlessing } from "@/ai/flows/generate-blessing";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, PartyPopper, Heart, ArrowRight, Link as LinkIcon, Download, Flower2 } from "lucide-react";

// TODO: Replace with your UPI details
const UPI_ID = "abhilashn08080-2@oksbi";
const UPI_QR_CODE_IMAGE_URL = "/ganesh-qr.png"; // Place your QR code in the `public` folder
const DONATION_AMOUNT = "10";
const RECEIVER_NAME = "Abhilash N";
const DONATION_NOTE = "Donation for Ganesh Chaturthi";


// Form Schema
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters.").max(50, "Name is too long."),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number."),
});
type FormData = z.infer<typeof formSchema>;

// Types
type Step = "details" | "payment" | "success";
type DonorData = { name: string; phone: string };

// Main Component
export function DonationFlow() {
  const [step, setStep] = useState<Step>("details");
  const [donorData, setDonorData] = useState<DonorData | null>(null);
  const [blessing, setBlessing] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleDetailsSubmit = (data: DonorData) => {
    setDonorData(data);
    setStep("payment");
  };

  const handlePaymentConfirm = async () => {
    if (!donorData) return;
    setIsLoading(true);
    try {
      const result = await generateBlessing({ donorName: donorData.name });
      setBlessing(result.blessing);
      setStep("success");
    } catch (error) {
      console.error("Error generating blessing:", error);
      toast({
        title: "Error",
        description: "Could not generate a blessing at this time. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetFlow = () => {
    setStep("details");
    setDonorData(null);
    setBlessing("");
  };

  const renderStep = () => {
    switch (step) {
      case "details":
        return <DetailsForm onSubmit={handleDetailsSubmit} />;
      case "payment":
        return <PaymentScreen onConfirm={handlePaymentConfirm} isLoading={isLoading} />;
      case "success":
        return <SuccessScreen blessing={blessing} onReset={resetFlow} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {renderStep()}
      </AnimatePresence>
    </div>
  );
}

// Sub-components
function DetailsForm({ onSubmit }: { onSubmit: (data: FormData) => void }) {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", phone: "" },
  });

  return (
    <motion.div
      key="details"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="shadow-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit mb-4">
            <Flower2 className="h-10 w-10 text-primary" />
          </div>
          <CardTitle className="font-headline text-3xl">
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block"
            >
              Ganesh
            </motion.span>
            <span className="font-light"> Dāna</span>
          </CardTitle>
          <CardDescription>Begin your offering for Ganesh Chaturthi</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Priya Sharma" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input type="tel" placeholder="10-digit number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full mt-4 font-bold" size="lg">
                Proceed to Donate <ArrowRight className="ml-2" />
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function PaymentScreen({ onConfirm, isLoading }: { onConfirm: () => void; isLoading: boolean }) {
  const upiLink = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(RECEIVER_NAME)}&am=${DONATION_AMOUNT}&cu=INR&tn=${encodeURIComponent(DONATION_NOTE)}`;

  return (
    <motion.div
      key="payment"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="shadow-2xl text-center">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Complete Your Dāna</CardTitle>
          <CardDescription>Scan the QR code or use the payment link.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center gap-6">
          <div className="p-4 bg-white rounded-lg border">
            <Image
              src={UPI_QR_CODE_IMAGE_URL}
              alt="UPI QR Code"
              width={250}
              height={250}
              className="rounded-md"
            />
          </div>
          <a href={upiLink} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" className="w-full">
              <LinkIcon className="mr-2" /> Pay via UPI App
            </Button>
          </a>
        </CardContent>
        <CardFooter className="flex-col gap-4">
          <Button onClick={onConfirm} disabled={isLoading} className="w-full font-bold" size="lg">
            {isLoading ? <Loader2 className="animate-spin" /> : "I Have Paid"}
          </Button>
          <p className="text-xs text-muted-foreground">Click after completing payment to get your blessing.</p>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

function SuccessScreen({ blessing, onReset }: { blessing: string; onReset: () => void }) {
  return (
    <motion.div
      key="success"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
    >
      <Card className="shadow-2xl text-center">
        <CardHeader>
          <div className="mx-auto bg-green-500/20 p-3 rounded-full w-fit mb-4">
            <PartyPopper className="h-10 w-10 text-green-500" />
          </div>
          <CardTitle className="font-headline text-3xl">Donation Received!</CardTitle>
          <CardDescription>A blessing for your generous heart.</CardDescription>
        </CardHeader>
        <CardContent className="text-left bg-primary/10 p-6 rounded-lg border border-primary/20 relative">
          <Flower2 className="absolute top-2 right-2 h-8 w-8 text-primary/30" />
          <p className="text-lg leading-relaxed whitespace-pre-wrap">{blessing || "Generating your blessing..."}</p>
          <Flower2 className="absolute bottom-2 left-2 h-8 w-8 text-primary/30" />
        </CardContent>
        <CardFooter className="flex-col gap-4 mt-6">
          <Button variant="outline" className="w-full" onClick={() => alert('PDF generation is a planned feature!')}>
            <Download className="mr-2" /> Download Receipt
          </Button>
          <Button onClick={onReset} className="w-full font-bold">
            Make Another Donation <Heart className="ml-2" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
