import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { enviarEmailComercial } from "./email-comercial";

/**
 * Envio direto do lead por e-mail ao comercial (formato original do site).
 * O formulário de contato agora usa `enviarContato` (src/lib/orkesstra.functions.ts),
 * que cria o lead no OrkeSSTra e usa este mesmo e-mail como reserva.
 */
const schema = z.object({
  name: z.string().trim().min(1).max(120),
  company: z.string().trim().max(160).default(""),
  employees: z.string().trim().max(60).default(""),
  phone: z.string().trim().max(40).default(""),
  message: z.string().trim().max(3000).default(""),
});

export const enviarLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => schema.parse(d))
  .handler(async ({ data }) => {
    await enviarEmailComercial(
      "Novo lead pelo site",
      `Novo lead pelo site — ${data.company || data.name}`,
      [
        ["Nome", data.name],
        ["Empresa", data.company],
        ["Porte da equipe", data.employees],
        ["Telefone", data.phone],
        ["Mensagem", data.message],
      ],
    );
    return { ok: true };
  });
