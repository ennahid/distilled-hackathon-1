import Panel from "@/components/Panel";
import { CloseIcon } from "@/components/icons";

type PhotosProps = {
  /** Photo carried over from the AI auto-fill step, shown as the cover image. */
  photo?: string | null;
  /** Remove the carried-over photo. */
  onRemovePhoto?: () => void;
};

export default function Photos({ photo, onRemovePhoto }: PhotosProps) {
  return (
    <Panel title="Photos" bodyClassName="p-0">
      {photo ? (
        <div className="border-b border-l-[3px] border-[#d3dbe2] border-l-[#3b6fe0] bg-[#eaf2fd] px-4 py-3 text-[13px] text-[#2b3a4a]">
          Fields suggested by AI — tap any field to edit
        </div>
      ) : null}

      <div className="p-4">
        <div className="rounded-[2px] border-2 border-dashed border-[#aec0ce] bg-[#fbfcfd]">
          {photo ? (
            <div className="flex min-h-[300px] flex-wrap items-start gap-4 p-5">
              {/* Cover image */}
              <div className="relative">
                <span className="absolute left-3 top-3 z-10 rounded-[3px] bg-[#5a5f63] px-2.5 py-1 text-[12px] font-bold text-white">
                  Cover Image
                </span>
                {onRemovePhoto ? (
                  <button
                    type="button"
                    onClick={onRemovePhoto}
                    aria-label="Remove photo"
                    className="absolute -right-2.5 -top-2.5 z-10 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-[#e6b3b3] bg-white text-[#d9302a] shadow-[0_1px_3px_rgba(0,0,0,0.15)] transition-colors hover:bg-[#fff2f2]"
                  >
                    <CloseIcon className="h-3.5 w-3.5" />
                  </button>
                ) : null}
                <div className="h-[220px] w-[220px] overflow-hidden rounded-[6px] border border-[#e2e2e2] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo}
                    alt="Cover"
                    className="h-full w-full object-contain p-4"
                  />
                </div>
              </div>

              {/* Add another photo placeholder */}
              <div className="flex h-[170px] w-[170px] items-center justify-center rounded-[6px] border-2 border-dashed border-[#c3d0db]">
                <span className="h-7 w-7 rounded-[3px] border-2 border-[#c3d0db]" />
              </div>
            </div>
          ) : (
            <div className="px-6 py-14 text-center">
              <div className="text-[26px] text-[#c3c3c3]">Drag a photo here</div>
              <div className="my-3 text-[18px] text-[#bcc3c9]">or</div>
              <button type="button" className="upload-btn cursor-pointer">
                Upload one from your computer
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-[#e6eaee] bg-[#f7f9fa] px-4 py-3 text-[13px] text-[#7a8590]">
        You are using the advanced image uploader. Having problems?{" "}
        <a href="#" className="font-bold text-[#2f6fb0] hover:underline">
          Try the basic uploader
        </a>{" "}
        instead.
      </div>
    </Panel>
  );
}
