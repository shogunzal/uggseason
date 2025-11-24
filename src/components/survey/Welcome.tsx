
import { Button } from "@/components/ui/button";
import { getBrandConfig } from "@/config/brand";

interface WelcomeProps {
  onStart: () => void;
}

export const Welcome = ({ onStart }: WelcomeProps) => {
  const brand = getBrandConfig();

  return (
    <div className="text-center animate-fadeIn">
      <img
        src={brand.logoPath}
        alt={brand.name}
        className="h-10 mx-auto mb-6"
      />
      <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
        UGG Winter Quiz: Find Your Perfect Cozy Pair
      </h1>
      <p className="mb-6 text-sm md:text-base text-gray-600">
        Answer a few quick questions about your winter style for a chance to receive a
        {" "}
        <span className="font-semibold">$500 UGG reward</span>.
      </p>
      <Button
        onClick={onStart}
        variant="survey-action"
        className="max-w-xs"
      >
        Start Quiz
      </Button>
    </div>
  );
};
