import React, { useState } from "react";
import { Modal } from "antd";
import "antd/dist/reset.css";

interface BookDemoModalProps {
  open: boolean;
  onClose: () => void;
}

type Status = "idle" | "submitting" | "success" | "error";

const BookDemo: React.FC<BookDemoModalProps> = ({ open, onClose }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [desc, setDesc] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const submitting = status === "submitting";

  const resetFields = () => {
    setName("");
    setEmail("");
    setPhone("");
    setDesc("");
    setCompany("");
  };

  const handleClose = () => {
    if (submitting) return;
    setStatus("idle");
    setErrorMessage("");
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          description: desc,
          company,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (!response.ok || !result?.ok) {
        throw new Error(result?.error ?? "Something went wrong.");
      }

      setStatus("success");
      resetFields();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : "Unable to send your request. Please try again."
      );
    }
  };

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      closeIcon={
        <span className="text-[#1D6748] hover:text-[#155c41] text-2xl font-bold">
          &times;
        </span>
      }
      styles={{
        body: {
          borderRadius: "1rem",
          padding: "1.5rem",
          background: "#fff",
        },
      }}
      width={420}
      className="!rounded-2xl"
    >
      <h2 className="text-2xl font-bold text-[#17423b] font-inter mb-6 text-center">
        Book a Demo
      </h2>

      {status === "success" ? (
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-[#17423b] font-inter text-base">
            Thank you! Your request has been sent. We&apos;ll be in touch
            shortly.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="bg-gradient-to-r from-[#7D58EE] to-[#2B117E] text-white font-inter px-6 py-3 rounded-[16px] shadow hover:scale-105 duration-500 transition"
          >
            Close
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            required
            placeholder="Name"
            className="w-full px-4 py-3 rounded-lg border border-[#7D58EE] focus:border-[#7D58EE] focus:ring-2 focus:ring-[#7D58EE]/20 outline-none font-inter text-[#17423b] bg-[#f9fafb] transition"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            required
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg border border-[#7D58EE] focus:border-[#7D58EE] focus:ring-2 focus:ring-[#7D58EE]/20 outline-none font-inter text-[#17423b] bg-[#f9fafb] transition"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <div className="w-full">
            <input
              type="tel"
              required
              placeholder="Phone Number"
              className="w-full px-4 py-3 rounded-lg border border-[#7D58EE] focus:border-[#7D58EE] focus:ring-2 focus:ring-[#7D58EE]/20 outline-none font-inter text-[#17423b] bg-[#f9fafb] transition"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <textarea
            required
            placeholder="Description"
            className="w-full px-4 py-3 rounded-lg border border-[#7D58EE] focus:border-[#7D58EE] focus:ring-2 focus:ring-[#7D58EE]/20 outline-none font-inter text-[#17423b] bg-[#f9fafb] transition min-h-[100px] resize-none"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />

          {status === "error" && (
            <p className="text-red-600 text-sm font-inter text-center">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            className="
          bg-gradient-to-r from-[#7D58EE] to-[#2B117E]  !text-[19.2px]
          duration-500 hover:scale-105 !text-white !font-normal 
          !px-6 !py-3 !rounded-[16px] shadow transition disabled:opacity-70 disabled:hover:scale-100
      "
            disabled={submitting}
          >
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </form>
      )}
    </Modal>
  );
};

export default BookDemo;
