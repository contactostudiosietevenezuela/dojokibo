import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ConsultationForm } from "@/features/consultation/ConsultationForm";

export const metadata: Metadata = {
  title: "Consultar estado | DojoKibō",
  description: "Consulta el estado de tu inscripción y mensualidad con tu cédula.",
};

export default function ConsultaPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="mx-auto flex max-w-xl flex-col gap-10 px-6 py-16">
          <SectionHeader
            eyebrow="Consulta"
            title="Consulta tu estado."
            description="Sin cuentas, sin contraseñas. Solo tu cédula."
          />
          <ConsultationForm />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
