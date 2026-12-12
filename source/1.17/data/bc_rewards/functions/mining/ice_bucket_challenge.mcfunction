execute if score reward bac_settings matches 1 run give @s minecraft:obsidian 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"方块.minecraft.黑曜石"}]}
scoreboard players add @s bac_advancements 1
