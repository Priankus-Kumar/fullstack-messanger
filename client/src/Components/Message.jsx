import { useContext, useEffect, useRef, useState } from "react";
import { useParams } from "react-router";
import { InboxHook } from "../Hooks/MessageApi";
import { SendMEssageToId } from "../Hooks/SenderHook";
import { Mystore } from "../Context/MyStore";

const idOf = (value) => String(value?._id || value?.id || value || "");

const Message = ({ currentUserId }) => {
  const { user, socket, onlineUserIds } = useContext(Mystore);
  const { getAllUser, getMessage, sendMessageApi } = InboxHook();
  const { id } = useParams();
  const myId = currentUserId || user?._id || user?.id;

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [media, setMedia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mediaPreview, setMediaPreview] = useState("");
  const bottomRef = useRef(null);

  const {
    handleSendMessage,
    navigate,
    sending,
    selectedUser,
    setSelectedUser,
  } = SendMEssageToId({
    sendMessageApi,
    text,
    setText,
    media,
    setMedia,
    setMessages,
  });

  const peer = selectedUser?._id === id ? selectedUser : null;
  const chat = messages.filter((message) => {
    const senderId = idOf(message.senderId);
    const receiverId = idOf(message.receiverId);
    return senderId === id || receiverId === id;
  });

  // Fetch selected user's details if page was refreshed
  useEffect(() => {
    if (selectedUser?._id === id) return;

    const fetchUser = async () => {
      try {
        const users = await getAllUser();
        const foundUser = users.find((user) => user._id === id);

        if (foundUser) {
          setSelectedUser(foundUser);
        }
      } catch (err) {
        console.log(err);
      }
    };

    fetchUser();
  }, [id, selectedUser?._id]);

  // Fetch messages whenever selected user changes
  useEffect(() => {
    let cancelled = false;

    const fetchMessages = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMessage(id);
        if (!cancelled) {
          setMessages((current) => {
            const byId = new Map(current.map((message) => [message._id, message]));
            data.forEach((message) => byId.set(message._id, message));
            return [...byId.values()].sort(
              (first, second) => new Date(first.createdAt) - new Date(second.createdAt),
            );
          });
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.response?.data?.message || "Unable to load messages");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchMessages();
    return () => {
      cancelled = true;
    };
  }, [id]);

  // Listen for saved messages broadcast to both private rooms.
  useEffect(() => {
    if (!socket) return;

    const onMessage = (incoming) => {
      const senderId = idOf(incoming.senderId);
      const receiverId = idOf(incoming.receiverId);

      if (senderId !== id && receiverId !== id) return;

      setMessages((current) =>
        current.some((message) => message._id === incoming._id)
          ? current
          : [...current, incoming].sort(
              (first, second) => new Date(first.createdAt) - new Date(second.createdAt),
            ),
      );
    };

    const reloadSavedMessages = async () => {
      try {
        const savedMessages = await getMessage(id);
        setMessages((current) => {
          const byId = new Map(savedMessages.map((message) => [message._id, message]));
          current.forEach((message) => {
            if (!byId.has(message._id)) byId.set(message._id, message);
          });
          return [...byId.values()].sort(
            (first, second) => new Date(first.createdAt) - new Date(second.createdAt),
          );
        });
      } catch (err) {
        setError(err.response?.data?.message || "Unable to reload messages");
      }
    };

    socket.on("message:new", onMessage);
    socket.on("connect", reloadSavedMessages);
    return () => {
      socket.off("message:new", onMessage);
      socket.off("connect", reloadSavedMessages);
    };
  }, [socket, id, getMessage]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.length]);

  useEffect(() => {
    if (!media) {
      setMediaPreview("");
      return;
    }

    const preview = URL.createObjectURL(media);
    setMediaPreview(preview);
    return () => URL.revokeObjectURL(preview);
  }, [media]);

  return (
    <div className="flex h-screen flex-col bg-[#F8F5F0]">
      {/* Chat header */}
      <div className="flex items-center gap-3 border-b border-[#EAE3DB] bg-white p-4">
        <button
          onClick={() => navigate("/inbox")}
          className="text-[#C45B49]"
        >
          Back
        </button>

        {peer && (
          <>
            <img
              src={peer.ProfilePic || "/default-avatar.png"}
              alt={peer.name}
              className="h-11 w-11 rounded-full object-cover"
            />

            <div>
              <h2 className="font-semibold text-[#292522]">
                {peer.name}
              </h2>

              <p className="text-xs text-stone-500">
                {onlineUserIds.includes(String(peer._id)) ? "Online" : "Offline"}
                {` · ${peer.email}`}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {loading ? (
          <p className="text-center text-stone-500">Loading messages...</p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : chat.length === 0 ? (
          <p className="text-center text-stone-500">
            No messages yet. Say hello!
          </p>
        ) : (
          chat.map((message) => {
            const senderId = idOf(message.senderId);
            const isOwnMessage = senderId === String(myId);
            const senderName =
              message.senderId?.name ||
              (isOwnMessage ? user?.name : peer?.name) ||
              "Unknown user";

            return (
              <div
                key={message._id}
                className={`flex ${
                  isOwnMessage ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl p-3 ${
                    isOwnMessage
                      ? "bg-[#C45B49] text-white"
                      : "bg-white text-[#292522]"
                  }`}
                >
                  <p className="mb-1 text-xs font-semibold opacity-80">
                    {senderName}
                  </p>
                  {message.text && <p className="wrap-break-words">{message.text}</p>}

                  {message.image && (
                    <img
                      src={message.image}
                      alt="Shared media"
                      className="mt-2 max-h-64 rounded-xl object-cover"
                    />
                  )}

                  <p className="mt-1 text-right text-xs opacity-70">
                    {new Date(message.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Message input */}
      <form
        onSubmit={handleSendMessage}
        className="flex items-center gap-2 border-t border-[#EAE3DB] bg-white p-3"
      >
        <label className="cursor-pointer text-[#C45B49]">
          <span className="text-sm">Attach</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => setMedia(e.target.files[0] || null)}
          />
        </label>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="min-w-0 flex-1 rounded-full bg-[#F8F5F0] px-4 py-3 text-[#292522] outline-none"
        />

        <button
          type="submit"
          disabled={sending || (!text.trim() && !media)}
          className="rounded-full bg-[#C45B49] px-5 py-3 font-medium text-white disabled:opacity-50"
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </form>

      {media && (
        <div className="flex items-center gap-3 bg-white px-4 pb-2 text-sm text-stone-500">
          {mediaPreview && (
            <img
              src={mediaPreview}
              alt="Selected attachment"
              className="h-14 w-14 rounded-lg object-cover"
            />
          )}
          <span className="min-w-0 flex-1 truncate">{media.name}</span>
          <button
            type="button"
            onClick={() => setMedia(null)}
            className="ml-3 text-[#C45B49]"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  );
};

export default Message;