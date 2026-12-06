import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";
import fundadorVideo from "@/assets/fundador-historia.mp4.asset.json";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Seção Quem ensina", () => {
  it("mostra o título e os fatos confirmados do Gil", () => {
    const { container } = render(<Page />);
    const section = container.querySelector("section#quem-ensina") as HTMLElement;
    expect(section.textContent).toContain("Sou o Gil. Antes da pizzaria, eu era CLT.");
    for (const fact of ["Ex-CLT", "10 anos", "4 lojas", "WhatsApp"]) {
      expect(section.textContent).toContain(fact);
    }
  });

  it("mantém o vídeo da história do fundador com capa e controle de som", () => {
    render(<Page />);
    const video = screen.getByLabelText("Vídeo da história do fundador") as HTMLVideoElement;
    expect(video.preload).toBe("auto");
    expect(video.muted).toBe(true);
    expect(video.parentElement?.querySelector("button[data-sound]")).toBeTruthy();
    expect(video.querySelector("source")?.getAttribute("src")).toBe(fundadorVideo.url);
  });

  it("fica entre o diferencial e a explicação de como funciona", () => {
    const { container } = render(<Page />);
    const teacher = container.querySelector("#quem-ensina") as HTMLElement;
    const next = teacher.nextElementSibling as HTMLElement;
    expect(next.id).toBe("como-funciona");
    expect(next.textContent).toContain("Você entra na plataforma Kiwify");
  });
});
