"use client";

import React, { useState } from "react";
import PaymentModal from "@/components/modals/PaymentModal";

const PlanDetails = ({ plan, onBack }: { plan: any; onBack: () => void }) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const handleOpenPaymentModal = () => {
    setIsPaymentModalOpen(true);
  };

  const handlePaymentConfirm = (paymentDetails: {
    cardNumber: string;
    expiry: string;
    cvv: string;
  }) => {
    console.log("Detalhes do pagamento:", paymentDetails);
    // Aqui você pode integrar com a API para processar o pagamento.
  };

  return (
    <div className="p-8 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-4">{plan.name}</h2>
      <p className="mb-4">{plan.description}</p>
      <button
        onClick={handleOpenPaymentModal}
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
      >
        Assinar Agora
      </button>
      <button
        onClick={onBack}
        className="ml-4 bg-gray-300 px-4 py-2 rounded-md hover:bg-gray-400"
      >
        Voltar
      </button>

      {/* Modal de pagamento */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onConfirm={handlePaymentConfirm}
      />
    </div>
  );
};

export default PlanDetails;
