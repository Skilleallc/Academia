import React from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

export interface TraitData {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface TraitUnlockedModalProps {
  isOpen: boolean;
  onClose: () => void;
  trait: TraitData | null;
}

export const TraitUnlockedModal: React.FC<TraitUnlockedModalProps> = ({
  isOpen, onClose, trait,
}) => {
  const { width, height } = useWindowSize();
  if (!trait) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md border-0 bg-[#0A0A12] text-foreground">
        {isOpen && (
          <Confetti width={width} height={height} numberOfPieces={150} recycle={false} colors={["#9333EA", "#C084FC", "#FFC107"]} />
        )}
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 180 }}
            className="mx-auto mb-4 w-28 h-28 rounded-full flex items-center justify-center text-5xl"
            style={{
              background: "linear-gradient(135deg, #9333EA, #6D28D9)",
              boxShadow: "0 0 40px rgba(147,51,234,0.55)",
            }}
          >
            <span>{trait.icon}</span>
          </motion.div>

          <div className="text-xs uppercase tracking-widest mb-1" style={{ color: "#C084FC", fontFamily: "Syne, sans-serif", fontWeight: 700 }}>
            Trait Desbloqueado
          </div>
          <h2 className="text-2xl mb-3" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>
            {trait.name}
          </h2>
          <p className="text-sm mb-5" style={{ color: "#AAAAD0" }}>
            {trait.description}
          </p>

          <div className="text-xs mb-4 px-3 py-2 rounded border" style={{ borderColor: "rgba(192,132,252,0.35)", background: "rgba(147,51,234,0.08)", color: "#C084FC" }}>
            Este trait es permanente y se aplica automáticamente
          </div>

          <Button
            onClick={onClose}
            className="w-full"
            style={{ background: "linear-gradient(135deg, #9333EA, #6D28D9)", color: "#fff", fontWeight: 700 }}
          >
            ¡Increíble!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TraitUnlockedModal;
