import { Card, CardDescription, CardTitle } from "@/components/ui/card";

export default function WhoAreWe() {
  return (
    <section id="us" className="container mx-auto px-4">
      <Card className="border-none shadow-lg overflow-hidden p-6 md:p-8">
        <CardTitle className="text-4xl text-primary-yellow">
          Who Are We?
        </CardTitle>
        <CardDescription className="text-base">
          Greetings from TRUST PROPERTY MANAGEMENT! Our goal is to make
          maintaining assets less stressful. As an administrator, we are aware
          of the amount of labor involved in managing everything, from locating
          trustworthy renters to maintaining upkeep. Our specialty is
          simplifying and streamlining that procedure. Consider us your amiable,
          supportive partner in safeguarding and increasing the value of
          what&apos;s invested in your trust. We&apos;re dedicated to honest,
          dependable service and transparent communication. Let us take care of
          the minutiae so you can concentrate on what really counts.
        </CardDescription>
      </Card>
    </section>
  );
}
