execute if score reward bac_settings matches 1 run give @s minecraft:bone 3
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +3 ","extra":[{"text":"物品.minecraft.bone"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:coal 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"物品.minecraft.煤炭"}]}
scoreboard players add @s bac_advancements 1
