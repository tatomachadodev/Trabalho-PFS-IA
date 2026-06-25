type MessageProps = {
  type: "success" | "error";
  text: string;
};

export function Message({ type, text }: MessageProps) {
  if (!text) {
    return null;
  }

  return <div className={`message ${type}`}>{text}</div>;
}
