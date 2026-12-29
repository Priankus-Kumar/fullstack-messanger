import { useContext } from "react";
import { useNavigate } from "react-router";
import { InboxHook } from "../Hooks/MessageApi";
import { Mystore } from "../Context/MyStore";

const Inbox = () => {
  const { user, conversations = [] } = useContext(Mystore);
  const { users = [] } = InboxHook();
  const navigate = useNavigate();

  const uniqueUsers = [...new Map(
    users
      .filter((listedUser) => String(listedUser._id) !== String(user?._id || user?.id || ""))
      .map((listedUser) => [String(listedUser._id), listedUser]),
  ).values()];

  const uniqueConversations = [...new Map(
    conversations
      .filter((conversation) => conversation?.user?._id)
      .map((conversation) => [String(conversation.user._id), conversation]),
  ).values()];

  const recentUserIds = new Set(
    uniqueConversations.map((conversation) => String(conversation.user._id)),
  );
  const newConversationUsers = uniqueUsers.filter(
    (listedUser) => !recentUserIds.has(String(listedUser._id)),
  );

  const openChat = (selectedUser) => {
    const userId = String(selectedUser?._id || selectedUser?.id || "");
    if (!userId) return;

    navigate(`/message/${userId}`, {
      state: { user: selectedUser },
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F5F0] p-4 md:p-8">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-6 text-3xl font-bold text-[#292522]">Your Inbox</h1>

        {/* Existing conversations */}
        <section className="mb-8">
          <h2 className="mb-4 text-lg font-semibold text-[#292522]">
            Recent Conversations
          </h2>

          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            {uniqueConversations.length === 0 ? (
              <p className="p-5 text-stone-500">
                No conversations yet. Start a new chat below.
              </p>
            ) : (
              uniqueConversations.map((conversation) => (
                <button
                  key={conversation.user._id}
                  onClick={() => openChat(conversation.user)}
                  className="flex w-full items-center gap-4 border-b border-[#EAE3DB] p-4 text-left transition hover:bg-[#F2E5DF]"
                >
                  <img
                    src={conversation.user.ProfilePic || "/default-avatar.png"}
                    alt={conversation.user.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#292522]">
                      {conversation.user.name}
                    </h3>

                    <p className="truncate text-sm text-stone-500">
                      {conversation.lastMessage.decryptionError
                        ? conversation.lastMessage.decryptionError === "keyChanged"
                          ? "Key changed; verify in chat"
                          : "Unable to decrypt message"
                        : conversation.lastMessage.text ||
                        (conversation.lastMessage.image
                          ? "Photo"
                          : "Start chatting")}
                    </p>
                  </div>

                  <span className="text-xs text-stone-400">
                    {new Date(
                      conversation.lastMessage.createdAt,
                    ).toLocaleDateString()}
                  </span>
                </button>
              ))
            )}
          </div>
        </section>

        {/* All users */}
        <section>
          <h2 className="mb-4 text-lg font-semibold text-[#292522]">
            Start a New Conversation
          </h2>

          <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
            {newConversationUsers.length === 0 ? (
              <p className="p-5 text-stone-500">No users available.</p>
            ) : (
              newConversationUsers.map((listedUser) => (
                <button
                  key={listedUser._id}
                  onClick={() => openChat(listedUser)}
                  className="flex w-full items-center gap-4 border-b border-[#EAE3DB] p-4 text-left transition hover:bg-[#F2E5DF]"
                >
                  <img
                    src={listedUser.ProfilePic || "/default-avatar.png"}
                    alt={listedUser.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-[#292522]">
                      {listedUser.name}
                    </h3>

                    <p className="truncate text-sm text-stone-500">
                      {listedUser.email}
                    </p>
                  </div>

                  <span className="text-sm font-medium text-[#C45B49]">
                    Message
                  </span>
                </button>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Inbox;
