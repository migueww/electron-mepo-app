import React from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/components/ui/drawer";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

function App() {
  const verifiedProduct = {
    sku: "123456789",
    description: "Produto Exemplo para Conferência",
    quantity: 10,
    verifiedQuantity: 7,
    rfids: [
      "RFID_0001",
      "RFID_0002",
      "RFID_0003",
      "RFID_0004",
      "RFID_0005",
      "RFID_0006",
      "RFID_0007",
      "RFID_0008",
      "RFID_0009",
      "RFID_0010",
      "RFID_0011",
      "RFID_0012",
    ],
  };
  const updateStockReceipt = () => {
    alert("Finalizar leitura clicado!");
  };

  return (
  <Drawer open={true} onOpenChange={() => {}}>
    <DrawerContent className="max-w-3xl mx-auto p-6 flex flex-col gap-8">
      
      <DrawerHeader>
        <DrawerTitle>Gravação de Tags</DrawerTitle>
        <DrawerDescription>
          Acompanhe abaixo o progresso da leitura das tags.
        </DrawerDescription>
      </DrawerHeader>

      {verifiedProduct ? (
        <>
          {/* Tabela com dados do produto */}
          <section className="p-4 border rounded-lg shadow-sm bg-white">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Sku</TableHead>
                  <TableHead>Descrição</TableHead>
                  <TableHead>Qtd Nota fiscal</TableHead>
                  <TableHead>Qtd Conferida</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>{verifiedProduct.sku}</TableCell>
                  <TableCell>{verifiedProduct.description}</TableCell>
                  <TableCell>{verifiedProduct.quantity}</TableCell>
                  <TableCell>{verifiedProduct.verifiedQuantity}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </section>

          {/* Alert com tags lidas */}
          <Alert>
            <AlertTitle>Tags lidas</AlertTitle>
            <p className="text-muted-foreground text-sm mb-4">
              Essas são as últimas 10 tags coletadas pelo leitor R3.
            </p>

            <Separator className="my-4" />

            <div className="flex flex-wrap items-center gap-2 text-sm break-all">
              {verifiedProduct.rfids.slice(-10).map((item, index, arr) => (
                <React.Fragment key={item}>
                  <div>{item}</div>
                  {index < arr.length - 1 && (
                    <Separator orientation="vertical" className="h-4" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </Alert>

          {/* Botão finalização */}
          <div className="mt-6">
            <Button onClick={() => updateStockReceipt()}>
              Finalizar leitura de tags
            </Button>
          </div>
        </>
      ) : (
        <p className="text-center text-gray-500">Nenhum produto verificado selecionado.</p>
      )}
      
    </DrawerContent>
  </Drawer>
);

}

export default App;