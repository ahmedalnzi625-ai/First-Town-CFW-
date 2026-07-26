import discord
import openai

# ضع مفتاح OpenAI ومفتاح بوت ديسكورد هنا
openai.api_key = "YOUR_OPENAI_API_KEY"
DISCORD_TOKEN = "YOUR_DISCORD_BOT_TOKEN"

intents = discord.Intents.default()
intents.message_content = True

client = discord.Client(intents=intents)

@client.event
async def on_ready():
    print(f"Logged in as {client.user}")

@client.event
async def on_message(message):
    # تجنب رد البوت على نفسه
    if message.author == client.user:
        return

    # اجعل البوت يرد إذا تم ذكره (Mention) أو في قناة معينة
    if client.user.mentioned_in(message):
        user_message = message.content.replace(f"<@{client.user.id}>", "").strip()
        
        try:
            # استخدام واجهة OpenAI الحديثة للرد
            response = openai.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": user_message}]
            )
            reply = response.choices[0].message.content
            await message.channel.send(reply)
        except Exception as e:
            await message.channel.send("عذراً، حدث خطأ أثناء معالجة طلبك.")

client.run(DISCORD_TOKEN)
