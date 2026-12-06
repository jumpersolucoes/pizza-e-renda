import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;
const TOP_VIDEO = "Vídeo da história do fundador";

describe("Primeiro vídeo do topo", () => {
  it("entra produzindo sozinho e começa mudo", () => {
    render(<Page />);
    const video = screen.getByLabelText(TOP_VIDEO) as HTMLVideoElement;
    expect(video.autoplay).toBe(true);
    expect(video.muted).toBe(true);
    expect(video.getAttribute("playsinline")).not.toBeNull();
    expect(video.getAttribute("preload")).toBe("auto");
  });

  it("liga e desliga o som pelo botão do vídeo", () => {
    render(<Page />);
    const video = screen.getByLabelText(TOP_VIDEO) as HTMLVideoElement;
    const frame = video.parentElement as HTMLElement;
    const button = frame.querySelector("button[data-sound]") as HTMLButtonElement;
    expect(button.textContent).toBe("Ativar som");
    fireEvent.click(button);
    expect(video.muted).toBe(false);
    expect(button.textContent).toBe("Som ligado");
    fireEvent.click(button);
    expect(video.muted).toBe(true);
  });
});
