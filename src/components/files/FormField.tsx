import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";

interface FormFieldProps {
  id: string;
  label: string;
  type?: string;
  register: any;
  error?: string;
}

export const FormField: React.FC<FormFieldProps> = ({ id, label, type = "text", register, error }) => {
  return (
    <div>
      <Label className="pb-2" htmlFor={id}>{label}</Label>
      <Input id={id} type={type} {...register(id)} />
      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
};
