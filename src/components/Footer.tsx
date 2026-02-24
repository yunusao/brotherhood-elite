import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#2A2A2A] mt-16">
      <div className="container-page py-10 text-sm text-[#BDBDBD] flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        
        {/* Left Side */}
        <div className="flex flex-col gap-3">
          
          <div className="flex flex-col gap-1">
            <span className="text-[#9CA3AF]">
              website made by
            </span>

            <a
              href="https://prodbyyao.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-base tracking-wide group transition"
            >
              <span
                className="text-[#47A614]"
                style={{
                  textShadow: "0 0 12px rgba(71,166,20,0.6)"
                }}
              >
                &gt; prod by{" "}
              </span>

              <span
                className="text-white group-hover:text-[#47A614] transition"
                style={{
                  textShadow: "0 0 10px rgba(255,255,255,0.5)"
                }}
              >
                yao
              </span>
              <span
                className="text-[#47A614]"
                style={{
                  textShadow: "0 0 12px rgba(71,166,20,0.6)"
                }}
              >
                _
              </span>

            </a>
          </div>

          <div>
            © {new Date().getFullYear()} Brotherhood Elite. All rights reserved.
          </div>

        </div>

        {/* Right Side */}
        <div className="flex gap-4">
          <Link className="hover:text-white transition" href="/tryouts">
            Tryouts
          </Link>
          <Link className="hover:text-white transition" href="/programs">
            Programs
          </Link>
          <Link className="hover:text-white transition" href="/contact">
            Contact
          </Link>
        </div>

      </div>
    </footer>
  );
}