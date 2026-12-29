import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";

export function SendMEssageToId({ sendMessageApi, text, setText, media, setMedia, setMessages }) {
  const { id } = useParams(); // the one person I am chatting with
  const location = useLocation();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [selectedUser, setSelectedUser] = useState(location.state?.user || null);

  // A new chat starts with an empty box, so a draft can't go to the wrong person
  useEffect(() => {
    setText("");
    setMedia(null);
  }, [id, setText, setMedia]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if ((!text.trim() && !media) || sending) return;

    const form = e.target;
    const formData = new FormData();
    formData.append("text", text);
    if (media) formData.append("media", media);

    try {
      setSending(true);
      const newMessage = await sendMessageApi(id, formData);

      setMessages((prev) => {
        if (prev.some((message) => message._id === newMessage._id)) return prev;
        return [...prev, newMessage].sort(
          (first, second) => new Date(first.createdAt) - new Date(second.createdAt),
        );
      });
      setText("");
      setMedia(null);
      form.reset();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || err.message || "Message not sent");
    } finally {
      setSending(false);
    }
  };

  return { handleSendMessage, navigate, sending, selectedUser, setSelectedUser };
}