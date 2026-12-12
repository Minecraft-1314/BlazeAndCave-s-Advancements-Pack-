execute if score reward bac_settings matches 1 run give @s minecraft:chorus_flower 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"block.minecraft.chorus_flower"}]}
scoreboard players add @s bac_advancements 1
