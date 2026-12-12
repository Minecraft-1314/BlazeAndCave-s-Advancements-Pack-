give @s minecraft:bone 3
tellraw @s {"color":"green","text":" +3 ","extra":[{"text":"物品.minecraft.bone"}]}
give @s minecraft:tipped_arrow[minecraft:potion_contents={potion:"minecraft:slowness"}] 8
tellraw @s {"color":"green","text":" +8 ","extra":[{"text":"item.minecraft.tipped_arrow.effect.slowness"}]}
