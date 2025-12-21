import Image from "next/image"

interface HeroProps {
  data: {
    name: string
    occupation: string
  }
}

export default function Hero({ data }: HeroProps) {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24 relative scan-line">
      <div className="flex flex-col items-center justify-center gap-8">
        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="flex-shrink-0">
            <Image
              src="/profile_picture.jpeg"
              alt={data.name}
              width={200}
              height={200}
              sizes="(max-width: 768px) 150px, 200px"
              priority
              className="rounded-full object-cover border-2 border-accent/50 shadow-lg w-[150px] h-[150px] md:w-[200px] md:h-[200px]"
            />
          </div>
          <div className="font-mono leading-tight">
            <pre className="text-[8px] sm:text-[10px] md:text-xs lg:text-sm neon-text">
              {`
██╗   ██╗██╗██████╗     ██╗  ██╗███████╗██████╗ ███████╗██╗ ██████╗
██║   ██║██║██╔══██╗    ██║ ██╔╝██╔════╝██╔══██╗██╔════╝██║██╔════╝
██║   ██║██║██║  ██║    █████╔╝ █████╗  ██████╔╝███████╗██║██║     
╚██╗ ██╔╝██║██║  ██║    ██╔═██╗ ██╔══╝  ██╔══██╗╚════██║██║██║     
 ╚████╔╝ ██║██████╔╝    ██║  ██╗███████╗██║  ██║███████║██║╚██████╗
  ╚═══╝  ╚═╝╚═════╝     ╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚══════╝╚═╝ ╚═════╝
`}
            </pre>
          </div>
        </div>

        <div className="text-center space-y-4">
          <h1 className="font-mono text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">{data.name}</h1>
          <div className="font-mono text-sm md:text-base text-muted-foreground border-t-2 border-b-2 pulse-border py-2 px-4">
            <span className="neon-cyan">{">"}</span> {data.occupation}
          </div>
        </div>
      </div>

      <div className="absolute top-4 left-4 text-accent/30 font-mono text-xs md:text-sm">╔═══</div>
      <div className="absolute top-4 right-4 text-accent/30 font-mono text-xs md:text-sm">═══╗</div>
      <div className="absolute bottom-4 left-4 text-accent/30 font-mono text-xs md:text-sm">╚═══</div>
      <div className="absolute bottom-4 right-4 text-accent/30 font-mono text-xs md:text-sm">═══╝</div>
    </section>
  )
}
