import React from "react";
import { motion } from "framer-motion";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Unlock } from "lucide-react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { LevelSystem } from "@/services/levelSystem";

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  newLevel: number;
  unlockedContent?: string[];
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen, onClose, newLevel, unlockedContent = [],
}) => {
  const { width, height } = useWindowSize();
  const skillPoints = LevelSystem.calculateSkillPoints(newLevel);

  return (
    <Dialog open={isOpen} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-md border-0 bg-[#0A0A12] text-foreground">
        {isOpen && (
          <Confetti width={width} height={height} numberOfPieces={200} recycle={false} />
        )}
        <div className="text-center py-4">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mx-auto mb-4 w-24 h-24 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #FFC107, #FF9800)",
              boxShadow: "0 0 40px rgba(255,193,7,0.6)",
            }}
          >
            <TrendingUp className="w-12 h-12 text-foreground" />
          </motion.div>

          <h2 className="text-2xl mb-2" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, letterSpacing: 1 }}>
            ¡Subiste de Nivel!
          </h2>
          <div className="text-5xl mb-4" style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, color: "#FFC107" }}>
            Nivel {newLevel}
          </div>

          <div className="flex items-center justify-center gap-2 mb-4 text-sm" style={{ color: "#AAAAD0" }}>
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>+{skillPoints} Skill Points</span>
          </div>

          {unlockedContent.length > 0 && (
            <div className="text-left bg-[#15151F] rounded-lg p-3 mb-4 border border-white/5">
              <div className="flex items-center gap-2 mb-2 text-xs uppercase tracking-wider" style={{ color: "#8888BB" }}>
                <Unlock className="w-3 h-3" />
                Contenido Desbloqueado
              </div>
              <ul className="space-y-1 text-sm">
                {unlockedContent.map((c, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="text-amber-400">▸</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <Button
            onClick={onClose}
            className="w-full"
            style={{ background: "linear-gradient(135deg, #FFC107, #FF9800)", color: "#0A0A12", fontWeight: 700 }}
          >
            ¡Continuar!
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default LevelUpModal;
