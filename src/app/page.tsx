import { DonationFlow } from "@/components/donation-flow";

export default function Home() {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center bg-cover bg-center bg-no-repeat p-4 sm:p-8"
      style={{ backgroundImage: "url('https://placehold.co/1920x1080.png')" }}
      data-ai-hint="ganesha religious festival"
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
      <div className="z-10 w-full max-w-md">
        <DonationFlow />
      </div>
    </main>
  );
}
