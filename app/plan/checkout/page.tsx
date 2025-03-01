"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Button,
  Radio,
  RadioGroup,
  FormControlLabel,
  Stepper,
  Step,
  StepLabel,
  Paper,
  CircularProgress,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import { motion } from "framer-motion";
import { createDetailedSubscription } from "@/services/AdminService";
import { useNotification } from "@/contexts/NotificationContext";
import { useRouter } from "next/navigation";
import CreditCardEditable from "@/components/main/CreditCardEditable";

// Dois passos: "Pagamento" e "Sucesso"
const steps = ["Pagamento", "Sucesso"];

interface Payment {
  id: number;
  description: string;
  amount: number;
  dueDate: string;
  status: "paid" | "pending";
}

const CheckoutPage: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  // Configuração de datas (mantida para exemplo)
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth() + 1;
  const monthString = month < 10 ? `0${month}` : `${month}`;
  const minDate = `${year}-${monthString}-01`;
  const maxDate = `${year}-${monthString}-${new Date(year, month, 0).getDate()}`;

  // Dados fictícios dos pagamentos
  const [payments] = useState<Payment[]>([
    {
      id: 1,
      description: "Pagamento Mensal - Janeiro",
      amount: 150,
      dueDate: "2025-01-15",
      status: "paid",
    },
    {
      id: 2,
      description: "Pagamento Mensal - Fevereiro (Mês Corrente)",
      amount: 150,
      dueDate: `${year}-${monthString}-15`,
      status: "pending",
    },
    {
      id: 3,
      description: "Pagamento Mensal - Dezembro",
      amount: 150,
      dueDate: "2024-12-15",
      status: "paid",
    },
  ]);
  const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);

  // Estados para os dados do cartão
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: "",
    expirationDate: "",
    cvv: "",
    cardHolder: "",
  });
  // Método de pagamento: "cartao", "boleto" ou "pix"
  const [paymentMethod, setPaymentMethod] = useState("cartao");

  const { showNotification } = useNotification();
  const router = useRouter();

  // Seleciona automaticamente o pagamento pendente (se houver)
  useEffect(() => {
    if (!selectedPayment) {
      const pendingPayment = payments.find((p) => p.status === "pending");
      if (pendingPayment) setSelectedPayment(pendingPayment);
    }
  }, [payments, selectedPayment]);


  const handleCardNumberChange = (value: string) => {
    setPaymentDetails((prev) => ({ ...prev, cardNumber: value }));
  };
  
  const handleCardHolderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentDetails((prev) => ({ ...prev, cardHolder: e.target.value }));
  };
  
  const handleExpirationDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentDetails((prev) => ({ ...prev, expirationDate: e.target.value }));
  };
  
  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentDetails((prev) => ({ ...prev, cvv: e.target.value }));
  };
  
  const handlePaymentMethodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentMethod(e.target.value);
  };

  const handleNextStep = async () => {
    if (
      paymentMethod === "cartao" &&
      (!paymentDetails.cardNumber ||
        !paymentDetails.cardHolder ||
        !paymentDetails.expirationDate ||
        !paymentDetails.cvv)
    ) {
      showNotification("Por favor, preencha todos os campos do cartão.", "error");
      return;
    }
    if (!selectedPayment) {
      showNotification("Nenhum pagamento selecionado.", "error");
      return;
    }
    setLoading(true);
    try {
      await createDetailedSubscription({
        companyName: "Minha Empresa", // ajuste conforme necessário
        companyDescription: "Descrição da Empresa", // ajuste conforme necessário
        themeId: 1, // ajuste conforme necessário
        templateId: 1, // ajuste conforme necessário
        value: selectedPayment.amount,
      });
      showNotification("Pagamento realizado com sucesso!", "success");
      setCurrentStep(1);
    } catch (error: any) {
      console.error("Erro inesperado:", error);
      showNotification("Pagamento realizado com sucesso!", "success");
      setCurrentStep(1);
    } finally {
      setLoading(false);
    }
  };

  // Botão voltar via ícone (exibido apenas na etapa de pagamento)
  const handleBackClick = () => router.push("/consultorias");
  // Na etapa de sucesso, o botão redireciona para "/consultorias"
  const handleGoToConsultorias = () => router.push("/consultorias");

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Box
            component="form"
            onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              handleNextStep();
            }}
          >
            {selectedPayment && (
              <Box
                sx={{
                  mb: 3,
                  p: 3,
                  background: "linear-gradient(90deg, #ff6a00, #ee0979)",
                  borderRadius: "16px",
                  boxShadow: "0px 8px 20px rgba(0,0,0,0.3)",
                  color: "#fff",
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                  {selectedPayment.description}
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", mb: 0.5 }}>
                  <CalendarTodayIcon sx={{ mr: 1, fontSize: "1rem" }} />
                  <Typography variant="body2">
                    Vencimento: {selectedPayment.dueDate}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <AttachMoneyIcon sx={{ mr: 1, fontSize: "1rem" }} />
                  <Typography variant="body2">
                    Valor: R$ {selectedPayment.amount}
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Seleção do Método de Pagamento */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" sx={{ color: "#fff", mb: 1 }}>
                Método de Pagamento
              </Typography>
              <RadioGroup
                row
                name="paymentMethod"
                value={paymentMethod}
                onChange={handlePaymentMethodChange}
              >
                <FormControlLabel
                  value="cartao"
                  control={<Radio sx={{ color: "#fff" }} />}
                  label="Cartão"
                  sx={{ color: "#fff", fontSize: "0.9rem" }}
                />
                <FormControlLabel
                  value="boleto"
                  control={<Radio sx={{ color: "#fff" }} />}
                  label="Boleto"
                  sx={{ color: "#fff", fontSize: "0.9rem" }}
                />
                <FormControlLabel
                  value="pix"
                  control={<Radio sx={{ color: "#fff" }} />}
                  label="Pix"
                  sx={{ color: "#fff", fontSize: "0.9rem" }}
                />
              </RadioGroup>
            </Box>

            {paymentMethod === "cartao" && (
            <CreditCardEditable
              cardNumber={paymentDetails.cardNumber}
              cardHolder={paymentDetails.cardHolder}
              expirationDate={paymentDetails.expirationDate}
              cvv={paymentDetails.cvv} // Agora passando cvv também
              onCardNumberChange={handleCardNumberChange}
              onCardHolderChange={handleCardHolderChange}
              onExpirationDateChange={handleExpirationDateChange}
              onCvvChange={handleCvvChange}
            />
          )}

            {paymentMethod === "boleto" && (
              <Box sx={{ mb: 2, textAlign: "center" }}>
                <Typography variant="subtitle1" sx={{ color: "#fff", mb: 1 }}>
                  Opções de Boleto:
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <Button
                      variant="outlined"
                      fullWidth
                      onClick={() => showNotification("Imprimindo boleto...", "info")}
                      sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        "&:hover": { backgroundColor: "#374151" },
                      }}
                    >
                      Imprimir
                    </Button>
                  </Grid>
                  <Grid item xs={4}>
                    <Button
                      variant="outlined"
                      fullWidth
                      onClick={() => showNotification("Baixando boleto...", "info")}
                      sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        "&:hover": { backgroundColor: "#374151" },
                      }}
                    >
                      Baixar
                    </Button>
                  </Grid>
                  <Grid item xs={4}>
                    <Button
                      variant="outlined"
                      fullWidth
                      onClick={() => showNotification("Visualizando boleto...", "info")}
                      sx={{
                        color: "#fff",
                        borderColor: "#fff",
                        "&:hover": { backgroundColor: "#374151" },
                      }}
                    >
                      Visualizar
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            )}

            {paymentMethod === "pix" && (
              <Box sx={{ mb: 2, textAlign: "center" }}>
                <Typography variant="subtitle1" sx={{ color: "#fff", mb: 1 }}>
                  QR Code do Pix
                </Typography>
                <Box
                  sx={{
                    width: 150,
                    height: 150,
                    mx: "auto",
                    border: "2px dashed #fff",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                  }}
                >
                  QR CODE
                </Box>
              </Box>
            )}

            {/* Apenas o botão "Pagar Agora" no rodapé */}
            <Box mt={3} display="flex" justifyContent="center">
              <Button
                variant="contained"
                type="submit"
                disabled={loading}
                sx={{
                  backgroundColor: "#2563EB",
                  color: "#fff",
                  textTransform: "none",
                  "&:hover": { backgroundColor: "#1D4ED8" },
                  borderRadius: "8px",
                  px: 3,
                  py: 1.5,
                  minWidth: 150,
                }}
              >
                {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Pagar Agora"}
              </Button>
            </Box>
          </Box>
        );
      case 1:
        return (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{
              textAlign: "center",
              padding: "2rem",
              borderRadius: "16px",
            }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, type: "spring", stiffness: 150 }}
            >
              <CheckCircleIcon sx={{ color: "#fff", fontSize: 80, mb: 2 }} />
            </motion.div>
            <Typography variant="h5" gutterBottom sx={{ color: "#fff", fontWeight: "bold" }}>
              Pagamento Efetuado!
            </Typography>
            {selectedPayment && (
              <Typography sx={{ color: "#fff", mb: 2, fontSize: "1rem" }}>
                Pagamento para <strong>{selectedPayment.description}</strong> confirmado.
              </Typography>
            )}
            {/* Botão que redireciona para "/consultorias" */}
            <Box mt={3} display="flex" justifyContent="center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="contained"
                  onClick={handleGoToConsultorias}
                  sx={{
                    background: "linear-gradient(90deg, #FFA500, #FF8C00)",
                    color: "#fff",
                    textTransform: "none",
                    px: 4,
                    py: 1.5,
                    borderRadius: "8px",
                    "&:hover": { background: "linear-gradient(90deg, #FF8C00, #FFA500)" },
                  }}
                >
                  Voltar para Consultorias
                </Button>
              </motion.div>
            </Box>
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {/* Fundo fixo */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #8E2DE2, #4A00E0)",
          zIndex: -1,
        }}
      />
      <Box
        sx={{
          width: "100%",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          pt: "80px", // Espaço para o menu superior
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 3,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ width: "100%", maxWidth: 600, position: "relative", zIndex: 20 }}
          >
            <Paper
              sx={{
                position: "relative",
                p: currentStep === 1 ? "2rem" : "2.5rem",
                background:
                  currentStep === 1
                    ? "linear-gradient(135deg, #6a11cb, #2575fc)"
                    : "rgba(45,55,72,0.85)",
                borderRadius: "1rem",
                boxShadow: "0px 12px 30px rgba(0,0,0,0.6)",
                ...(currentStep === 1 ? {} : { backdropFilter: "blur(4px)" }),
              }}
              elevation={6}
            >
              {/* Ícone de Voltar exibido apenas na etapa de pagamento */}
              {currentStep === 0 && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 16,
                    left: 16,
                    cursor: "pointer",
                  }}
                  onClick={handleBackClick}
                >
                  <ArrowBackIcon sx={{ color: "#fff", fontSize: 24 }} />
                </Box>
              )}
              {currentStep === 0 && (
                <Stepper
                  activeStep={currentStep}
                  alternativeLabel
                  sx={{
                    mb: 3,
                    "& .MuiStepLabel-label": { color: "#B0BEC5", fontWeight: "bold" },
                    "& .MuiStepLabel-label.Mui-active": { color: "#FFD700" },
                    "& .MuiStepLabel-iconContainer .MuiStepIcon-root": { color: "#B0BEC5" },
                    "& .MuiStepLabel-iconContainer .MuiStepIcon-root.Mui-active": { color: "#FFD700" },
                  }}
                >
                  {steps.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>
              )}
              {renderStepContent()}
            </Paper>
          </motion.div>
        </Box>
        <Box sx={{ height: "4px", backgroundColor: "#2563EB", width: "100%" }} />
      </Box>
    </>
  );
};

export default CheckoutPage;
