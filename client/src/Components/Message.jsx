import { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router";
import { InboxHook } from "../Hooks/MessageApi";



const Message = ({ currentUserId }) => {
 const{ getAllUser, getconversation, getMessage, sendMessageApi,}=  InboxHook()
  const { id } = useParams();

  const location = useLocation();
  const navigate = useNavigate();

  const [selectedUser, setSelectedUser] = useState(
    location.state?.user || null
  );

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [media, setMedia] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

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
    const fetchMessages = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getMessage(id);
        setMessages(data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load messages"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, [id]);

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

  return (
    <div className="flex h-screen flex-col bg-[#F8F5F0]">

      {/* Chat header */}
      <div className="flex items-center gap-3 border-b border-[#EAE3DB] bg-white p-4">
        <button
          onClick={() => navigate("/inbox")}
          className="text-[#C45B49] md:hidden"
        >
          Back
        </button>

        {selectedUser && (
          <>
            <img
              src={
                selectedUser.ProfilePic || "/default-avatar.png"
              }
              alt={selectedUser.name}
              className="h-11 w-11 rounded-full object-cover"
            />

            <div>
              <h2 className="font-semibold text-[#292522]">
                {selectedUser.name}
              </h2>

              <p className="text-xs text-stone-500">
                {selectedUser.email}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">

        {loading ? (
          <p className="text-center text-stone-500">
            Loading messages...
          </p>
        ) : error ? (
          <p className="text-center text-red-600">{error}</p>
        ) : messages.length === 0 ? (
          <p className="text-center text-stone-500">
            No messages yet. Say hello!
          </p>
        ) : (
          messages.map((message) => {
            const isOwnMessage =
              getSenderId(message.senderId) === currentUserId;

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
                  {message.text && <p>{message.text}</p>}

                  {message.image && (
                    <img
                      src={message.image}
                      alt="Shared media"
                      className="mt-2 max-h-64 rounded-xl object-cover"
                    />
                  )}

                  <p className="mt-1 text-right text-xs opacity-70">
                    {new Date(message.createdAt).toLocaleTimeString(
                      [],
                      { hour: "2-digit", minute: "2-digit" }
                    )}
                  </p>
                </div>
              </div>
            );
          })
        )}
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
        <div className="bg-white px-4 pb-2 text-sm text-stone-500">
          Selected: {media.name}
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