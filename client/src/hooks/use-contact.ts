import { useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { ContactFormData } from "@/components/ContactForm";

export function useContactSubmit() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      // In frontend-only mode, we'll simulate the API call
      // In a real application, you would send the data to an actual backend endpoint
      console.log('Contact form submitted:', data);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Return a success response
      return { message: "Inquiry received (Frontend Only Mode)" };
    },
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for contacting Elite Management. We'll get back to you shortly.",
        variant: "default",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
