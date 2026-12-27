import { useLocation, useNavigate, useParams } from "react-router";
import { useState } from "react";

export function SendMEssageToId({
  sendMessageApi,
  text,
  setText,
  media,
  setMedia,
  setMessages,
}) {
  const { id } = useParams();

  const location = useLocation();
  const navigate = useNavigate();
  const [sending, setSending] = useState(false);
  const [selectedUser, setSelectedUser] = useState(
    location.state?.user || null,
  );

  // Send text or image message
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if ((!text.trim() && !media) || sending) return;

    try {
      setSending(true);

      const formData = new FormData();

      formData.append("text", text);

      if (media) {
        formData.append("media", media);
      }

      const newMessage = await sendMessageApi(id, formData);

      setMessages((prev) => [...prev, newMessage]);

      setText("");
      setMedia(null);

      // Clear the file input after successful send
      e.target.reset();
    } catch (err) {
      console.log(err.response?.data || err.message);
    } finally {
      setSending(false);
    }
  };

  // Determine message sender ID (populated or unpopulated)
  const getSenderId = (sender) => {
    return typeof sender === "object" ? sender?._id : sender;
  };

  // ================================
  return {
    handleSendMessage,
    getSenderId,
    location,
    navigate,
    sending,
    setSending,
    selectedUser,
    setSelectedUser,
  };
}
