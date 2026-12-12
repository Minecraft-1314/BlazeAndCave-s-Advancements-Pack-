give @s minecraft:tipped_arrow[minecraft:potion_contents={potion:"minecraft:slowness"}] 32
tellraw @s {"color":"green","text":" +32 ","extra":[{"text":"item.minecraft.tipped_arrow.effect.slowness"}]}
give @s minecraft:enchanted_book[minecraft:stored_enchantments={"minecraft:projectile_protection":2}] 1
tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"附魔.minecraft.projectile_protection"},{"text":" "},{"text":"结界.2级"},{"text":" "},{"text":"item.minecraft.enchanted_book"}]}
