import { creations } from '../../constants';

export default function Example() {
    return (
        <>
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>

            <h1 className="text-3xl font-semibold text-center mx-auto">
                My Journey in Tech
            </h1>

            <div className="mx-auto mt-5"
          style={{
            width: "408px",
            height: "3px",
            borderRadius: "99px",
            background: "linear-gradient(to right, var(--gradient-hero-from), var(--gradient-hero-to))",
          }}       />

            <p className="text-sm text-slate-500 text-center mt-2 max-w-lg mx-auto">
                A collection of memorable moments from my learning journey,
                coding experiences, hackathons, team collaborations, and achievements
                that have shaped my growth as a developer.
            </p>

            <div className="hidden md:flex items-stretch items-center gap-6 h-[400px] w-full  mt-10 mx-auto">
                {creations.map((item) => (
                    <div
                        key={item.id}
                        className="relative group flex-grow transition-all w-56 h-[400px] duration-500 hover:w-full"
                    >
                        <img
                            className={`h-full w-full object-cover ${item.objectPosition}`}
                            src={item.image}
                            alt={item.title}
                        />
                        <div className="absolute inset-0 flex flex-col justify-end p-10 text-white bg-black/50 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <h1 className="text-3xl">{item.title}</h1>
                            <p className="text-sm">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Mobile: 2-col grid */}
            <div className="grid grid-cols-2 gap-3 mt-10 md:hidden">
                {creations.map((item) => (
                    <div
                        key={item.id}
                        className="relative group overflow-hidden rounded-xl aspect-[3/4] cursor-pointer"
                    >
                        <img
                            src={item.image}
                            alt={item.title}
                            className={`h-full w-full object-cover transition-transform
                duration-500 group-hover:scale-105 ${item.objectPosition}`}
                        />
                        <div
                            className="absolute inset-0 flex flex-col justify-end p-4
                bg-gradient-to-t from-black/65 to-transparent
                opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        >
                            <h2 className="text-white text-sm font-semibold">{item.title}</h2>
                            <p className="text-white/75 text-xs mt-0.5 line-clamp-2">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}
