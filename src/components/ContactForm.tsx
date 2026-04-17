import { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import gsap from "gsap";
import { toast } from "sonner";
import { Send } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

const formSchema = z.object({
  email: z.string().email({ message: "Por favor, insira um e-mail válido." }),
  subject: z.string().min(3, { message: "O assunto deve ter pelo menos 3 caracteres." }),
  message: z.string().min(10, { message: "A mensagem deve ter pelo menos 10 caracteres." }),
});

type FormValues = z.infer<typeof formSchema>;

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLDivElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsSubmitting(true);
    
    // Simulate API call
    console.log("Form submitted:", values);
    
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success("Mensagem enviada com sucesso! Entrarei em contato em breve.");
    form.reset();
    setIsSubmitting(false);
  };

  return (
    <div ref={formRef} className="w-full max-w-xl mx-auto backdrop-blur-md bg-card/40 p-8 rounded-2xl border border-border/50 shadow-2xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem className="space-y-2 text-left">
                  <FormLabel className="text-muted-foreground font-body text-xs uppercase tracking-[0.2em] ml-1">E-mail</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="seu@email.com" 
                      {...field} 
                      className="bg-background/40 border-border/40 focus:border-primary/50 transition-all duration-300 h-12 rounded-xl"
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem className="space-y-2 text-left">
                  <FormLabel className="text-muted-foreground font-body text-xs uppercase tracking-[0.2em] ml-1">Assunto</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Dúvida, Orçamento, Olá..." 
                      {...field} 
                      className="bg-background/40 border-border/40 focus:border-primary/50 transition-all duration-300 h-12 rounded-xl"
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="space-y-2 text-left">
                  <FormLabel className="text-muted-foreground font-body text-xs uppercase tracking-[0.2em] ml-1">Mensagem</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Como posso te ajudar?" 
                      {...field} 
                      className="bg-background/40 border-border/40 focus:border-primary/50 transition-all duration-300 min-h-[140px] resize-none rounded-xl"
                    />
                  </FormControl>
                  <FormMessage className="text-xs text-red-400" />
                </FormItem>
              )}
            />
          </div>

          <Button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground font-body font-bold text-sm tracking-widest uppercase rounded-full transition-all duration-500 shadow-xl shadow-primary/20 group relative overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-3">
              {isSubmitting ? (
                "Enviando..."
              ) : (
                <>
                  Enviar Mensagem
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-white/10 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default ContactForm;
