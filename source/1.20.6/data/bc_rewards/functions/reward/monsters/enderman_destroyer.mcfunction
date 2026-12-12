give @s minecraft:ender_pearl 4
tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"item.minecraft.ender_pearl"}]}
give @s minecraft:enchanted_book[minecraft:stored_enchantments={"minecraft:knockback":1}] 1
tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"结界.minecraft.击退"},{"text":" "},{"text":"结界.level.1"},{"text":" "},{"text":"item.minecraft.enchanted_book"}]}
