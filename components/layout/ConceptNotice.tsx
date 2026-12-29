import { Container } from "./Container";

/**
 * Sitewide notice. Urban Brand Creatives is a design concept, not a trading
 * agency, and the clients, quotes and figures in the work section are invented.
 * This says so on every page rather than burying it in a README, so nobody can
 * read a case study here and take it for a real result.
 */
export function ConceptNotice() {
  return (
    <div className="bg-moss-dark text-bone">
      <Container className="py-2.5">
        <p className="text-xs leading-relaxed">
          <span className="font-semibold">Concept site.</span> Urban Brand
          Creatives is a design exercise, not a working agency. The clients,
          quotes, figures and team members shown here are invented, and no
          service is offered or sold.
        </p>
      </Container>
    </div>
  );
}
