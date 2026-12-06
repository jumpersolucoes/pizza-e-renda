import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { describe, expect, it } from "vitest";

import { Route } from "@/routes/index";
import fundadorVideo from "@/assets/fundador-historia.mp4.asset.json";

const Page = Route.options.component as unknown as () => ReactElement;

describe("Vídeo do fundador", () => {
  it("mantém o vídeo da história do fundador com capa e controle de som", () => {
    render(<Page />);
    const video = screen.getByLabelText("Vídeo da história do fundador") as HTMLVideoElement;
    expect(video.preload).toBe("auto");
    expect(video.muted).toBe(true);
    expect(video.parentElement?.querySelector("button[data-sound]")).toBeTruthy();
    expect(video.querySelector("source")?.getAttribute("src")).toBe(fundadorVideo.url);
  });

});
