"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, CheckCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext"; // Import Hook

export default function DonatePage() {
  const { t } = useLanguage(); // Get translations
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      donorName: formData.get("donorName"),
      amount: Number(formData.get("amount")),
      txnId: formData.get("txnId"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        body: JSON.stringify(data),
      });
      
      if (res.ok) {
        setSuccess(true);
      }
    } catch (error) {
      console.error("Failed to submit");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <h1 className="text-4xl font-bold text-center mb-8 text-orange-600">{t.donate.title}</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Side: Payment Details */}
        <div className="space-y-6">
          <Card className="bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle>{t.donate.bankTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 font-medium text-gray-700">
              <div className="flex justify-between items-center p-2 bg-white rounded">
                <span>Ac No: 1234 5678 9012</span>
                <Copy className="h-4 w-4 cursor-pointer text-gray-400 hover:text-orange-500" />
              </div>
              <div className="flex justify-between items-center p-2 bg-white rounded">
                <span>IFSC: SBIN0001234</span>
                <Copy className="h-4 w-4 cursor-pointer text-gray-400 hover:text-orange-500" />
              </div>
              <div className="p-2">
                <p className="text-sm text-gray-500">Name: Shri Radha Rani Seva Sansthan</p>
                <p className="text-sm text-gray-500">Bank: State Bank of India</p>
              </div>
            </CardContent>
          </Card>

          <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
            <div className="w-48 h-48 bg-gray-200 flex items-center justify-center mb-4">
              <span className="text-gray-400 text-sm text-center">QR Code</span>
            </div>
            <p className="text-sm text-gray-500">{t.donate.scanTitle}</p>
          </div>
        </div>

        {/* Right Side: Verification Form */}
        <Card>
          <CardHeader>
            <CardTitle>{t.donate.formTitle}</CardTitle>
            <p className="text-sm text-gray-500">{t.donate.formDesc}</p>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="flex flex-col items-center justify-center py-10 text-center text-green-600 animate-in fade-in">
                <CheckCircle className="h-16 w-16 mb-4" />
                <h3 className="text-2xl font-bold">{t.donate.success}</h3>
                <Button onClick={() => setSuccess(false)} variant="outline" className="mt-6">
                  Reset
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.donate.fields.name}</label>
                  <Input name="donorName" required placeholder="e.g. Rahul Kumar" />
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.donate.fields.amount}</label>
                  <Input name="amount" type="number" required placeholder="501" />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.donate.fields.txnId}</label>
                  <Input name="txnId" required />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">{t.donate.fields.message}</label>
                  <Input name="message" />
                </div>

                <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white" disabled={loading}>
                  {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  {t.donate.submit}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}