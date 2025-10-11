import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormField } from "@/components/files/FormField";

const prospectSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
  role: z.string().min(1, "El rol es obligatorio")
});

type ProspectForm = z.infer<typeof prospectSchema>;

interface ProspectFormProps {
  onSubmit: (data: ProspectForm) => void;
  initialValues?: Partial<ProspectForm>;
}

export function ProspectForm({ onSubmit, initialValues }: ProspectFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ProspectForm>({
    resolver: zodResolver(prospectSchema),
    defaultValues: initialValues
  });

  const submit = (data: ProspectForm) => {
    onSubmit(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4">
      <FormField id="name" label="Nombre" register={register} error={errors.name?.message} />
      <FormField id="email" label="Correo" type="email" register={register} error={errors.email?.message} />
      <FormField id="password" label="Contraseña" type="password" register={register} error={errors.password?.message} />
      <FormField id="role" label="Rol" register={register} error={errors.role?.message} />

      <div className="text-right">
        <Button type="submit">Agregar</Button>
      </div>
    </form>
  );
}
