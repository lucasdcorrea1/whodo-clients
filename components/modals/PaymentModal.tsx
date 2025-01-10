"use client";

import React from "react";

type PaymentModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (paymentDetails: { cardNumber: string; expiry: string; cvv: string }) => void;
  payment?: any;
};

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onConfirm, payment }) => {
  const [paymentDetails, setPaymentDetails] = React.useState({
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setPaymentDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirm = () => {
    onConfirm(paymentDetails);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60]">
      <div className="bg-white rounded-lg shadow-lg w-96 p-6">
        <h2 className="text-lg font-bold mb-4">Pagamento</h2>
        <div className="space-y-4">
          <input
            type="text"
            name="cardNumber"
            placeholder="Número do cartão"
            value={paymentDetails.cardNumber}
            onChange={handleInputChange}
            className="w-full border rounded-md p-3"
          />
          <input
            type="text"
            name="expiry"
            placeholder="Validade (MM/AA)"
            value={paymentDetails.expiry}
            onChange={handleInputChange}
            className="w-full border rounded-md p-3"
          />
          <input
            type="text"
            name="cvv"
            placeholder="CVV"
            value={paymentDetails.cvv}
            onChange={handleInputChange}
            className="w-full border rounded-md p-3"
          />
        </div>
        <div className="flex justify-end mt-6 space-x-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 rounded-md hover:bg-gray-400 transition"
          >
            Cancelar
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
// TO-DO: Regra Pagou gerar Role user de Admin;
