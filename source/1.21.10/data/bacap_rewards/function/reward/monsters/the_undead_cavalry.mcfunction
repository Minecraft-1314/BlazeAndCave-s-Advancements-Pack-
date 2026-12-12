give @s minecraft:arrow 32
give @s minecraft:enchanted_book[minecraft:stored_enchantments={"minecraft:power":3}] 1
tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"item.minecraft.arrow"}]}
tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"结界.minecraft.power"},{"text":" "},{"text":"结界.3级"},{"text":" "},{"text":"item.minecraft.enchanted_book"}]}
