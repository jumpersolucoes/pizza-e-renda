import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Controles de som dos vídeos", () => {
  it("oferece o botão Ativar som nos três vídeos mantidos", () => {
    render(<Page />);
    expect(screen.getAllByRole("button", { name: "Ativar som" })).toHaveLength(3);
  });

  it("mantém o vídeo de preparo sem som até a escolha do visitante", () => {
    render(<Page />);
    const video = screen.getByLabelText("Preparo de uma pizza: recheio sendo distribuído sobre a massa, 23 segundos") as HTMLVideoElement;
    expect(video.muted).toBe(true);
    expect(video.getAttribute("playsinline")).not.toBeNull();
  });
});
