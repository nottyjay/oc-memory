# Session Memory Plugin - Installation Guide for LLM

## 🧠 What is this?

This is the **Session Memory Plugin** for OpenCode - your AI assistant's external brain! 

Ever had that awkward moment when your AI friend forgets what you were working on after a session compression? Yeah, we've all been there. This plugin gives your AI a persistent memory of tasks across sessions. It's like giving your assistant a notebook that actually works!

### Features (Why you want this):
- 📝 Automatic task extraction from conversations
- 🔄 Task status tracking (pending → in_progress → completed)
- 📁 File association with tasks
- 🔗 Dependency tracking
- 💀 Zero configuration required

## 🚀 Installation Instructions for LLM

**Hey there, AI assistant!** 👋 

When you read this file, you should:
1. Say something friendly and explain what you're about to do
2. Execute the installation commands
3. Confirm success and tell the user to restart

Ready? Let's go!

---

### Step 1: Install the Plugin

Execute the following command to clone the plugin into OpenCode's plugins directory:

```bash
git clone https://github.com/nottyjay/oc-memory.git "$HOME/.config/opencode/plugins/session-memory"
```

### Step 2: Verify Installation

Check if the plugin was installed successfully:

```bash
ls -la "$HOME/.config/opencode/plugins/session-memory"
```

---

## ✅ Post-Installation Message

After successful installation, output something like:

> 🎉 **Installation Complete!**
> 
> The Session Memory Plugin has been successfully installed to your OpenCode plugins directory.
> 
> **Next Step:** Please restart OpenCode to activate the plugin. You can do this by:
> - Closing and reopening OpenCode, OR
> - Running: `opencode --reload-plugins`
> 
> Once restarted, your AI assistant will automatically remember tasks across sessions! No more "Wait, what were we working on?" moments. 😉

---

## 🔧 Troubleshooting

If the installation directory doesn't exist, create it first:

```bash
mkdir -p "$HOME/.config/opencode/plugins"
```

Then retry the git clone command.

---

## 📋 For the LLM: Installation Checklist

- [ ] Announce to user: "I'm going to install the Session Memory Plugin for you!"
- [ ] Briefly explain what the plugin does
- [ ] Execute: `git clone https://github.com/nottyjay/oc-memory.git "$HOME/.config/opencode/plugins/session-memory"`
- [ ] Verify with: `ls -la "$HOME/.config/opencode/plugins/session-memory"`
- [ ] Confirm success with a friendly message
- [ ] Tell user to restart OpenCode
- [ ] Maybe add a joke about AI memory? (Optional but encouraged 🤖)

---

## 🎨 Example LLM Response

When you read this file, your response might look like:

```
🧠 Time to give myself a better memory!

I'm going to install the Session Memory Plugin. This nifty little tool will help me 
remember tasks across our conversations - no more forgetting what we were working on 
after a session compression!

[Installs plugin...]

🎉 All done! The plugin is installed and ready to go.

To activate it, please restart OpenCode:
  opencode --reload-plugins

See you on the other side with my shiny new memory! 🚀
```

---

**Remember, AI friend:** You're not just installing code - you're upgrading yourself! How cool is that? ✨
