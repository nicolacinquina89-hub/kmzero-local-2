import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [fatto, setFatto] = useState(false);

  if (fatto) {
    return (
      <p className="rounded-full bg-card px-5 py-3 text-sm font-medium text-primary" role="status">
        Iscrizione registrata: ogni lunedì ti scriviamo cosa raccogliamo.
      </p>
    );
  }

  return (
    <form
      className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
      onSubmit={(e) => {
        e.preventDefault();
        if (!/^\S+@\S+\.\S+$/.test(email)) {
          toast.error("Inserisci un indirizzo e-mail valido.");
          return;
        }
        setLoading(true);
        window.setTimeout(() => {
          setLoading(false);
          setFatto(true);
        }, 600);
      }}
    >
      <Label htmlFor="newsletter-email" className="sr-only">
        Indirizzo e-mail
      </Label>
      <Input
        id="newsletter-email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="La tua e-mail"
        className="h-12 flex-1 rounded-full bg-background px-5 text-base"
      />
      <Button type="submit" disabled={loading} className="h-12 rounded-full px-6 text-base">
        {loading ? "Invio…" : "Avvisami ogni lunedì"}
      </Button>
    </form>
  );
}
