execute if score reward bac_settings matches 1 run give @s minecraft:feather 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"物品.minecraft.羽毛"}]}
scoreboard players add @s bac_advancements 1
