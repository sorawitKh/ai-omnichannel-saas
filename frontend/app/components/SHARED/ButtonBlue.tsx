"use client";
import { cn } from "@/app/lib/utils";
import Button from "@mui/material/Button";
import { ReactNode } from "react";

interface ButtonBlueProps {
  background: string;
  text: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  height: string;
  className?: string;
}

export default function ButtonBlue({
  background,
  text,
  endIcon,
  startIcon,
  height,
  className,
}: ButtonBlueProps) {
  return (
    <Button
      className={cn("rounded-lg normal-case", className)}
      sx={{ background, height }}
      variant='contained'
      startIcon={startIcon}
      endIcon={endIcon}
    >
      {text}
    </Button>
  );
}
