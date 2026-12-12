execute if score reward bac_settings matches 1 run give @s minecraft:golden_carrot 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"item.minecraft.golden_carrot"}]}
scoreboard players add @s bac_advancements 1
