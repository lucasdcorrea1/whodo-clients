import React from "react";

interface Payment {
  value?: number; // Representa o valor do pagamento
}

interface PaymentModalProps {
  isOpen: boolean; // Define se o modal está aberto ou não
  onClose: () => void; // Função para fechar o modal
  onConfirm: (paymentDetails: { cardNumber: string; expiry: string; cvv: string }) => void; // Função para confirmar o pagamento
  payment?: any; // Dados do pagamento (opcional)
  loading?: boolean; // Estado de carregamento (opcional)
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  payment,
  loading = false,
}) => {
  if (!isOpen) {
    return null;
  }

  const handleSubmit = () => {
    const mockPaymentDetails = {
      cardNumber: "1234 5678 1234 5678",
      expiry: "12/24",
      cvv: "123",
    };
    onConfirm(mockPaymentDetails);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-gray-600 text-xl font-bold mb-4">Detalhes do Pagamento</h2>
        <div className="mb-4">
          <p className="text-gray-600">
            <strong>Valor:</strong> R$ {payment?.newPrice?.toFixed(2) || "0.00"}
          </p>
        </div>
        {loading ? (
          <p className="text-center text-blue-500">Processando...</p>
        ) : (
          <div className="flex justify-end gap-4">
            <button
              onClick={handleSubmit}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Confirmar Pagamento
            </button>
            <button
              onClick={onClose}
              className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;
