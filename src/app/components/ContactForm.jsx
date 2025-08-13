import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

export default function ContactForm() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-stretch font-sans">
      {/* Infos de contact */}
      <div className="bg-yellow-200 rounded-2xl p-10 shadow-lg flex flex-col justify-between border border-yellow-300 flex-1 min-h-[480px]">
        <div>
          <h2 className="font-extrabold text-xl mb-4 text-black font-sans">
            Vous pouvez me joindre à travers le formulaire ci-contre
          </h2>
          <p className="mb-8 text-black text-lg leading-relaxed font-normal">
            Ou contact-moi pas email ou par téléphone
          </p>
        </div>

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-4">
            <div className="bg-gray-300 p-3 rounded-full text-gray-700">
              <FaEnvelope size={20} />
            </div>
            <div>
              <div className="text-sm text-black font-normal">Email</div>
              <div className="font-bold text-black">lizahoglele08@gmail.com</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-gray-300 p-3 rounded-full text-gray-700">
              <FaPhone size={20} />
            </div>
            <div>
              <div className="text-sm text-black font-normal">Téléphone</div>
              <div className="font-bold text-black">+229 0168298626</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-gray-300 p-3 rounded-full text-gray-700">
              <FaMapMarkerAlt size={20} />
            </div>
            <div>
              <div className="text-sm text-black font-normal">Adresse</div>
              <div className="font-bold text-black">Cotonou, Bénin</div>
            </div>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <form className="bg-white p-4 lg:p-10 rounded-2xl shadow-lg space-y-6 border border-gray-200 flex-1 flex flex-col min-h-[480px]">
        <div>
          <label className="block mb-1 font-semibold text-black text-base">
            Nom & Prénom
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base"
            placeholder="Ex: liz aho"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold text-black text-base">
            Email
          </label>
          <input
            type="email"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base"
            placeholder="Ex: lizahoglele08@gmail.com"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold text-black text-base">
            Numéro de téléphone
          </label>
          <input
            type="tel"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base"
            placeholder="Ex: +229 01 XX XX XX XX"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold text-black text-base">
            Objet du message
          </label>
          <input
            type="text"
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base"
            placeholder="Ex: Collaboration, Préoccupation"
          />
        </div>
        <div className="flex-grow">
          <label className="block mb-1 font-semibold text-black text-base">
            Message
          </label>
          <textarea
            className="w-full border border-gray-300 p-3 rounded focus:outline-none focus:ring-2 focus:ring-yellow-400 text-base resize-none h-28"
            placeholder="Entrez votre message ici ...."
          />
        </div>
        <button
          type="submit"
          className="bg-green-400 hover:bg-green-500 text-black px-6 py-3 rounded-lg font-bold flex items-center justify-center gap-2 w-full"
        >
          <FaPaperPlane size={18} />
          Envoyer
        </button>
      </form>
    </div>
  );
}
