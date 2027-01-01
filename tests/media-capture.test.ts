import { describe, expect, it, vi } from "vitest";
import { MediaCaptureManager } from "../src/services/media";

describe("MediaCaptureManager", () => {
  it("releases microphone tracks without stopping the active camera", () => {
    const camera = { kind: "video", readyState: "live", stop: vi.fn() };
    const microphone = { kind: "audio", readyState: "live", stop: vi.fn() };
    class FakeMediaStream {
      constructor(private readonly tracks: unknown[]) {}
      getVideoTracks() {
        return this.tracks.filter(
          (track) => (track as typeof camera).kind === "video",
        );
      }
    }
    vi.stubGlobal("MediaStream", FakeMediaStream);
    const manager = new MediaCaptureManager();
    (manager as unknown as { mediaStream: MediaStream }).mediaStream = {
      getAudioTracks: () => [microphone],
      getVideoTracks: () => [camera],
    } as unknown as MediaStream;

    const remaining = manager.stopAudioCapture();
    expect(microphone.stop).toHaveBeenCalledOnce();
    expect(camera.stop).not.toHaveBeenCalled();
    expect(remaining?.getVideoTracks()).toHaveLength(1);
  });
});
