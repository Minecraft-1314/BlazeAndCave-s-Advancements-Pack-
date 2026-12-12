execute if score reward bac_settings matches 1 run give @s minecraft:sunflower 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"方块.minecraft.向日葵"}]}
scoreboard players add @s bac_advancements 1
