"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useUser } from "@/components/providers/UserProvider";

export function UsernameDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { username, save } = useUser();
  const [value, setValue] = useState(username);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setValue(username);
      setError("");
    }
  }, [open, username]);

  const submit = () => {
    const result = save(value);
    if (!result.ok) {
      setError(result.error ?? "Username noto‘g‘ri.");
      return;
    }
    onClose();
  };

  return (
    <Modal
      open={open}
      title={username ? "Username’ni o‘zgartirish" : "Username kiriting"}
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Bekor qilish
          </Button>
          <Button onClick={submit}>Saqlash</Button>
        </>
      }
    >
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submit();
        }}
        className="space-y-3"
      >
        <p className="text-zinc-400">
          3–20 belgi. Ma’lumot faqat shu brauzerda saqlanadi.
        </p>
        <Input
          autoFocus
          value={value}
          maxLength={20}
          placeholder="Masalan: shaxmatchi"
          onChange={(event) => {
            setValue(event.target.value);
            setError("");
          }}
        />
        {error ? <p className="text-sm text-red-300">{error}</p> : null}
        <button type="submit" className="hidden" aria-hidden="true" tabIndex={-1} />
      </form>
    </Modal>
  );
}