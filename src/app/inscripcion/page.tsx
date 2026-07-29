import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { EnrollmentForm } from "@/features/enrollments/EnrollmentForm";

export const metadata: Metadata = {
  title: "Inscripción | DojoKibō",
  description: "Inscríbete en DojoKibō — dojo de Karate-Do en Villa Alianza, Venezuela.",
};

export default function InscripcionPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="mx-auto flex max-w-xl flex-col gap-10 px-6 py-16">
          <SectionHeader
            eyebrow="Inscripción"
            title="Empieza tu entrenamiento."
            description="Completa el formulario y un Sensei revisará tu solicitud. No se activa como alumno hasta que el pago sea verificado."
          />
          <EnrollmentForm />
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
