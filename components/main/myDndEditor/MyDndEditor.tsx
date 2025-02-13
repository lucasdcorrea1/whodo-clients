"use client";

import React, { useEffect, useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import {
  Accordion,
  AccordionSummary,
  Button,
  Grid,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import SettingsIcon from "@mui/icons-material/Settings";

import { templateService } from "@/services/AdminService";
import { useNotification } from "@/contexts/NotificationContext";
import { visiblePropsMap } from "@/components/componentsMap";
import { componentDefinitionMap } from "@/components/componentsDefinitions";
import { FiSave } from "react-icons/fi";

import AlertIcon from "@mui/icons-material/Warning";
import CarouselIcon from "@mui/icons-material/ViewCarousel";
import ServicesIcon from "@mui/icons-material/Build";
import ProductListIcon from "@mui/icons-material/List";
import ProductSliderIcon from "@mui/icons-material/Slideshow";
import BannerIcon from "@mui/icons-material/Image";
import BannerButtonIcon from "@mui/icons-material/TouchApp";
import ScrollingBannerIcon from "@mui/icons-material/Autorenew";

// Mapeia cada prop para um rótulo amigável
const propLabels: Record<string, string> = {
  xs: "Itens por linha",
  title: "Título",
  maxItems: "Quantidade Máxima",
  priority: "Prioridade",
  products: "Fonte de Produtos",
  // etc. Adicione outros conforme necessidade
};

// Blocos disponíveis (mock)
const availableBlocks = [
  {
    id: "Alerta",
    type: "ModalNewsletter",
    theme: "default",
    props: {
      open: "openModalNewsletter",
      onClose: "handleCloseModalNewsLetter",
    },
    icon: <AlertIcon />,
  },
  {
    id: "Carousel",
    type: "Carousel",
    theme: "default",
    props: {},
    icon: <CarouselIcon />,
  },
  {
    id: "Serviços",
    type: "ServiceList",
    theme: "default",
    props: {},
    icon: <ServicesIcon />,
  },
  {
    id: "Lista Produtos",
    type: "ProductList",
    theme: "default",
    props: {
      xs: 6,
      title: "Mais vendidos",
      maxItems: 6,
      priority: "component",
      products: "home.products",
    },
    icon: <ProductListIcon />,
  },
  {
    id: "Slider Produtos",
    type: "ProductSlider",
    theme: "default",
    props: {
      title: "Promoção Verão 2025",
      products: "home.products",
    },
    icon: <ProductSliderIcon />,
  },
  {
    id: "Banner",
    type: "PromotionalBanner",
    theme: "default",
    props: {
      src: "/assets/images/banners/promo_01.jpg",
    },
    icon: <BannerIcon />,
  },
  {
    id: "Banner Botão",
    type: "PromotionalBanner2",
    theme: "default",
    props: {
      src: "https://bazaar.ui-lib.com/assets/images/products/bg-gradient.png",
    },
    icon: <BannerButtonIcon />,
  },
  {
    id: "Banner Automático",
    type: "ScrollingBanner",
    theme: "default",
    props: {},
    icon: <ScrollingBannerIcon />,
  },
];

export default function MyDndEditor(props: any) {
  const [layoutBlocks, setLayoutBlocks] = useState<any[]>([]);
  const { showNotification } = useNotification();
  const setPreviewJson = props.setPreviewJson;

  // Estado para a modal de configuração do componente (config modal)
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [configBlockIndex, setConfigBlockIndex] = useState<number | null>(null);

  // Estado para a modal dos blocos disponíveis (usada no mobile)
  const [availableBlocksDialogOpen, setAvailableBlocksDialogOpen] = useState(false);

  // Hook para detectar mobile
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // Carrega template do backend (props.template) e converte
  useEffect(() => {
    if (props.template && props.template.length > 0) {
      try {
        const data = JSON.parse(props.template);
        const mapped = data.map((item: any) => {
          const def = componentDefinitionMap[item.type];
          const label = def ? def.label : item.type;
          return {
            id: label,
            type: item.type,
            theme: item.theme,
            props: item.props,
            visible: true, // Adiciona a propriedade de visibilidade
          };
        });
        setLayoutBlocks(mapped);
        setPreviewJson(mapped);
      } catch (error) {
        console.error("Erro ao parse do template JSON:", error);
      }
    }
  }, [props.template]);

  // Função para adicionar um bloco (usada tanto no drag & drop quanto no modal mobile)
  const addBlock = (block: any) => {
    const newBlock = {
      id: block.id,
      type: block.type,
      theme: block.theme,
      props: { ...block.props },
      visible: true, // inicia com visibilidade true
    };

    const newLayout = [...layoutBlocks, newBlock];
    setLayoutBlocks(newLayout);
    setPreviewJson(newLayout);
  };

  // Ao soltar o item (drag end) – apenas para a versão desktop
  const onDragEnd = (result: any) => {
    const { source, destination } = result;
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Painel esquerdo -> Painel direito
    if (
      source.droppableId === "AVAILABLE_BLOCKS" &&
      destination.droppableId === "LAYOUT_BLOCKS"
    ) {
      const block = availableBlocks.find((b) => b.id === result.draggableId);
      if (!block) return;
      addBlock(block);
    }

    // Reordenar dentro do painel direito
    if (
      source.droppableId === "LAYOUT_BLOCKS" &&
      destination.droppableId === "LAYOUT_BLOCKS"
    ) {
      const newLayout = Array.from(layoutBlocks);
      const [movedItem] = newLayout.splice(source.index, 1);
      newLayout.splice(destination.index, 0, movedItem);
      setLayoutBlocks(newLayout);
      setPreviewJson(newLayout);
    }
  };

  // Funções para manipular a listagem
  const handleDelete = (index: number) => {
    const newLayout = layoutBlocks.filter((_, i) => i !== index);
    setLayoutBlocks(newLayout);
    setPreviewJson(newLayout);
  };

  const handleThemeChange = (index: number, newTheme: string) => {
    const newLayout = layoutBlocks.map((block, i) =>
      i === index ? { ...block, theme: newTheme } : block
    );
    setLayoutBlocks(newLayout);
    setPreviewJson(newLayout);
  };

  const handlePropChange = (blockIndex: number, propName: string, value: any) => {
    const newLayout = layoutBlocks.map((block, i) =>
      i === blockIndex ? { ...block, props: { ...block.props, [propName]: value } } : block
    );
    setLayoutBlocks(newLayout);
    setPreviewJson(newLayout);
  };

  const handleToggleVisibility = (index: number) => {
    const newLayout = layoutBlocks.map((block, i) =>
      i === index ? { ...block, visible: !block.visible } : block
    );
    setLayoutBlocks(newLayout);
    setPreviewJson(newLayout);
  };

  const openConfigModal = (index: number) => {
    setConfigBlockIndex(index);
    setConfigModalOpen(true);
  };

  const closeConfigModal = () => {
    setConfigModalOpen(false);
    setConfigBlockIndex(null);
  };

  // Renderiza o formulário de configuração (dentro da modal)
  const renderConfigForm = (block: any, index: number) => {
    const { type, props } = block;
    const visibleProps = visiblePropsMap[type] || [];

    if (visibleProps.length === 0)
      return <p>Não há propriedades configuráveis para este componente.</p>;

    return (
      <div className="flex flex-col gap-2">
        {visibleProps.map((propName) => {
          const label = propLabels[propName] || propName;
          return (
            <label
              key={propName}
              className="flex flex-col text-sm text-white-700"
            >
              <span className="font-medium">{label}:</span>
              <input
                className="border rounded px-2 py-1 mt-1 text-black"
                value={props[propName] || ""}
                onChange={(e) =>
                  handlePropChange(index, propName, e.target.value)
                }
              />
            </label>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col" style={{ zIndex: 45, width: '100%', maxWidth: isMobile? '100%' : 1200, margin: "0 auto" }}>
      {/* Se estiver em mobile, não exibe o painel esquerdo e mostra um botão para abrir a janela dos blocos */}
      {isMobile ? (
        <div className="p-2 flex justify-end">
          <Button
            variant="contained"
            color="primary"
            onClick={() => setAvailableBlocksDialogOpen(true)}
          >
            Adicionar Bloco
          </Button>
        </div>
      ) : (
        // Versão desktop: exibe o painel esquerdo com os blocos disponíveis
        <div className="flex flex-row gap-2 md:gap-4 w-full" style={{ zIndex: 45 }}>
          <DragDropContext onDragEnd={onDragEnd}>
            <div className="flex flex-row gap-2 md:gap-4 w-full">
              {/* Painel ESQUERDO */}
              <div className="w-1/3">
                <Droppable
                  droppableId="AVAILABLE_BLOCKS"
                  isDropDisabled={true}
                  type="BLOCK"
                >
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      style={{ background: "rgb(255 255 255 / 0.1)" }}
                      className="w-full bg-white shadow-md rounded p-4 h-[600px] overflow-auto"
                    >
                      <h3 className="text-lg font-semibold text-white-800 mb-4">
                        Blocos Disponíveis
                      </h3>

                      <Grid container spacing={2}>
                        {availableBlocks.map((item, index) => (
                          <Grid item xs={6} key={item.id}>
                            <Draggable draggableId={item.id} index={index}>
                              {(providedDrag) => (
                                <div
                                  ref={providedDrag.innerRef}
                                  {...providedDrag.draggableProps}
                                  {...providedDrag.dragHandleProps}
                                  className="bg-purple-700 rounded shadow hover:shadow-lg transition-all cursor-move flex flex-col items-center justify-center p-2"
                                  style={{
                                    minHeight: "80px",
                                    color: "white",
                                    ...providedDrag.draggableProps.style,
                                  }}
                                >
                                  {item.icon}
                                  <strong className="mt-1">{item.id}</strong>
                                </div>
                              )}
                            </Draggable>
                          </Grid>
                        ))}
                      </Grid>
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>

              {/* Painel DIREITO */}
              <div className="w-2/3">
                <Droppable droppableId="LAYOUT_BLOCKS" type="BLOCK">
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      style={{
                        background: snapshot.isDraggingOver
                          ? "rgba(63, 81, 181, 0.2)"
                          : "rgba(255,255,255,0.05)",
                        borderColor: snapshot.isDraggingOver ? "#3f51b5" : "#aaa",
                        minHeight: "300px",
                      }}
                      className="w-full rounded p-4 h-full border border-white border-dashed"
                    >
                      <h3 className="text-lg font-semibold text-white-800 mb-4">
                        Layout (Arraste aqui)
                      </h3>
                      {layoutBlocks.map((block, index) => (
                        <Draggable
                          draggableId={`layout-${index}`}
                          index={index}
                          key={`layout-${index}`}
                        >
                          {(providedDrag, snapshotDrag) => (
                            <div
                              ref={providedDrag.innerRef}
                              {...providedDrag.draggableProps}
                              {...providedDrag.dragHandleProps}
                              className={`rounded-lg p-4 mb-4 bg-purple-600 text-white ${
                                snapshotDrag.isDragging
                                  ? "scale-105 shadow-2xl"
                                  : "scale-100 shadow"
                              }`}
                              style={{
                                minHeight: "80px",
                                ...providedDrag.draggableProps.style,
                              }}
                            >
                              <div className="flex justify-between items-center">
                                <span className="text-lg font-medium">
                                  {block.id}
                                </span>
                                <div className="flex items-center space-x-2">
                                  <IconButton
                                    onClick={() => handleToggleVisibility(index)}
                                    size="small"
                                    className="text-white"
                                  >
                                    {block.visible ? (
                                      <VisibilityIcon fontSize="small" />
                                    ) : (
                                      <VisibilityOffIcon fontSize="small" />
                                    )}
                                  </IconButton>
                                  <IconButton
                                    onClick={() => openConfigModal(index)}
                                    size="small"
                                    className="text-white"
                                  >
                                    <SettingsIcon fontSize="small" />
                                  </IconButton>
                                </div>
                              </div>
                              <div className="mt-3 flex justify-between items-center">
                                <label className="text-sm font-medium">
                                  Estilo:
                                </label>
                                <select
                                  value={block.theme}
                                  onChange={(e) =>
                                    handleThemeChange(index, e.target.value)
                                  }
                                  className="text-black rounded px-2 py-1 text-sm"
                                >
                                  <option value="default">Padrão</option>
                                  <option value="neon">Neon</option>
                                </select>
                              </div>

                              <div className="mt-3 flex justify-end">
                                <Button
                                  variant="contained"
                                  color="error"
                                  onClick={() => handleDelete(index)}
                                  size="small"
                                  style={{ textTransform: "none" }}
                                >
                                  Remover
                                </Button>
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            </div>
          </DragDropContext>
        </div>
      )}

      {/* Se estiver em mobile, exibe também a área do DragDropContext apenas com o painel direito */}
      {isMobile && (
        <div className="flex flex-col gap-4">
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="LAYOUT_BLOCKS" type="BLOCK">
              {(provided, snapshot) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    background: snapshot.isDraggingOver
                      ? "rgba(63, 81, 181, 0.2)"
                      : "rgba(255,255,255,0.05)",
                    borderColor: snapshot.isDraggingOver ? "#3f51b5" : "#aaa",
                    minHeight: "300px",
                  }}
                  className="w-full rounded p-4 border border-white border-dashed"
                >
                  <h3 className="text-lg font-semibold text-white-800 mb-4">
                    Layout (Arraste aqui)
                  </h3>
                  {layoutBlocks.map((block, index) => (
                    <Draggable
                      draggableId={`layout-${index}`}
                      index={index}
                      key={`layout-${index}`}
                    >
                      {(providedDrag, snapshotDrag) => (
                        <div
                          ref={providedDrag.innerRef}
                          {...providedDrag.draggableProps}
                          {...providedDrag.dragHandleProps}
                          className={`rounded-lg p-4 mb-4 bg-purple-600 text-white ${
                            snapshotDrag.isDragging
                              ? "scale-105 shadow-2xl"
                              : "scale-100 shadow"
                          }`}
                          style={{
                            minHeight: "80px",
                            ...providedDrag.draggableProps.style,
                          }}
                        >
                          <div className="flex justify-between items-center">
                            <span className="text-lg font-medium">
                              {block.id}
                            </span>
                            <div className="flex items-center space-x-2">
                              <IconButton
                                onClick={() => handleToggleVisibility(index)}
                                size="small"
                                className="text-white"
                              >
                                {block.visible ? (
                                  <VisibilityIcon fontSize="small" />
                                ) : (
                                  <VisibilityOffIcon fontSize="small" />
                                )}
                              </IconButton>
                              <IconButton
                                onClick={() => openConfigModal(index)}
                                size="small"
                                className="text-white"
                              >
                                <SettingsIcon fontSize="small" />
                              </IconButton>
                            </div>
                          </div>
                          <div className="mt-3 flex justify-between items-center">
                            <label className="text-sm font-medium">
                              Estilo:
                            </label>
                            <select
                              value={block.theme}
                              onChange={(e) =>
                                handleThemeChange(index, e.target.value)
                              }
                              className="text-black rounded px-2 py-1 text-sm"
                            >
                              <option value="default">Padrão</option>
                              <option value="neon">Neon</option>
                            </select>
                          </div>
                          <div className="mt-3 flex justify-end">
                            <Button
                              variant="contained"
                              color="error"
                              onClick={() => handleDelete(index)}
                              size="small"
                              style={{ textTransform: "none" }}
                            >
                              Remover
                            </Button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>
      )}

      {/* Modal de configuração (mesmo que já estava implementado) */}
      <Dialog open={configModalOpen} onClose={closeConfigModal} fullWidth>
        <DialogTitle>Configurar Componente</DialogTitle>
        <DialogContent>
          {configBlockIndex !== null &&
            renderConfigForm(layoutBlocks[configBlockIndex], configBlockIndex)}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeConfigModal} color="secondary">
            Cancelar
          </Button>
          <Button onClick={closeConfigModal} color="primary" variant="contained">
            Salvar
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog
        open={availableBlocksDialogOpen}
        onClose={() => setAvailableBlocksDialogOpen(false)}
        fullWidth
      >
        <DialogTitle>Selecione um Bloco</DialogTitle>
        <DialogContent>
          <Grid container spacing={2}>
            {availableBlocks.map((item) => (
              <Grid item xs={6} key={item.id}>
                <div
                  className="bg-purple-700 rounded shadow hover:shadow-lg transition-all cursor-pointer flex flex-col items-center justify-center p-2"
                  style={{ minHeight: "80px", color: "white" }}
                  onClick={() => {
                    addBlock(item);
                    setAvailableBlocksDialogOpen(false);
                  }}
                >
                  {item.icon}
                  <strong className="mt-1">{item.id}</strong>
                </div>
              </Grid>
            ))}
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setAvailableBlocksDialogOpen(false)} color="secondary">
            Fechar
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}
